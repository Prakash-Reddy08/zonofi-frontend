import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActionIntention,
  DiscountType,
  POLineData,
  PoFile,
  Product,
  SelectedLine,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedCustomerDetails,
  getUserInviteId,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetIsUserPermitted,
  usePublishToBotMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import { RowItem } from '../model';
import { DiscountPayloadData } from '@zonofi/seller-design-system';
import {
  CurrentPage,
  FooterFocusedAction,
} from '../../chat-action-drawer/drawers/chat-action-create-order/hooks/interface';
import { v4 as uuidv4 } from 'uuid';
import {
  ChatActionType,
  getFormattedAmount,
  toMajorCurrency,
  toMinorCurrency,
} from '@zonofi/common';
import {
  CellKeyDownEvent,
  ColDef,
  FullWidthCellKeyDownEvent,
  ICellRendererParams,
} from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { QtyEditor } from '../components/qty-editor';
import { TypeOptions } from 'react-toastify';
import { ProductTitleEditorAutoComplete } from '../components/title-editor-autocomplete';
import { ProductTitleRenderer } from '../components/product-title-renderer';

interface useCreateOrderWorkbookProps {
  callCartAPI: () => void;
  productsInCart: POLineData[];
  cartAPIResponse: any;
  onDelete: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => void;
  onDeleteUnmapped: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => void;
  onReplace: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    }
  ) => void;
  onChangeQuantity: (
    selectedLine: SelectedLine,
    qty: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: ActionIntention
  ) => void;
  editOrderResponse: any;
  footerRef: React.RefObject<HTMLDivElement>;
  onApplyLineLevelDiscount: (
    discount: number,
    discountType: DiscountType,
    selectedProduct: any
  ) => any;
  onCloseDrawer: () => void;
  onReplaceUnMappedProduct: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    }
  ) => void;
  triggerFooterKeyboardEvent: boolean;
  footerFocusedAction: FooterFocusedAction | null;
  setTriggerFooterKeyboardEvents: (val: boolean) => void;
  setFooterFocusedAction: (val: FooterFocusedAction | null) => void;
  onChangePrice: (
    selectedLine: SelectedLine,
    qty: number,
    newPrice: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: ActionIntention
  ) => void;
  replaceUnmappedProductAPIResponse: any;
  triggerToastMessage: ({
    message,
    type,
  }: {
    message: string;
    type: TypeOptions;
  }) => void;
}

export const useCreateOrderWorkbook = ({
  callCartAPI,
  productsInCart,
  cartAPIResponse,
  onDelete,
  onReplace,
  onChangeQuantity,
  editOrderResponse,
  footerRef,
  onDeleteUnmapped,
  onApplyLineLevelDiscount,
  onCloseDrawer,
  onReplaceUnMappedProduct,
  triggerFooterKeyboardEvent,
  footerFocusedAction,
  setTriggerFooterKeyboardEvents,
  setFooterFocusedAction,
  onChangePrice,
  replaceUnmappedProductAPIResponse,
  triggerToastMessage,
}: useCreateOrderWorkbookProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const tdRef = useRef<HTMLTableCellElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const dropdownListItemsRef = useRef<any[]>([]);
  const gridRef = useRef<AgGridReact<any> | null>(null);

  const userInviteId = useAppSelector(getUserInviteId);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { entityId: orderId, orderText, orderStatus } = actionDrawer;

  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const isUserAllowedToEditPrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);
  const [selected, setSelected] = useState<number>(0);
  const [showKeys, setShowKeys] = useState(true);
  const [searchKey, setSearchKey] = useState('');
  const [activeCell, setActiveCell] = useState<number>(1);
  const [activeRow, setActiveRow] = useState<number>(0);
  const [dataRows, setDataRows] = useState<RowItem[]>([]);
  const [activeProductItem, setActiveProductItem] = useState(-1);
  const [openDiscountForRowIndex, setOpenDiscountForRowIndex] = useState<
    number | null
  >(null);
  const [selectedPriceList, setSelectedPriceList] = useState<{
    id: string;
    name: string;
  }>({
    id: '',
    name: '',
  });
  const [dropdownState, setDropdownState] = useState<{
    open: boolean;
    rowIndex: number | null;
    colId: string | null;
    top: number;
    left: number;
  }>({
    open: false,
    rowIndex: null,
    colId: null,
    top: 0,
    left: 0,
  });

  const [listProductsAPI, listProductsAPIResponse] =
    useGetCfaProductsListMutation();
  const [publishToBotAPI, publishToBotAPIResponse] = usePublishToBotMutation();
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();

  const currentPage: CurrentPage = useMemo(() => {
    const pathName = window.location.pathname;
    if (pathName.includes('customers/manual'))
      return CurrentPage.SEARCH_AND_ADD_PRODUCT;
    if (pathName.includes('/customers')) {
      return CurrentPage.CUSTOMERS_PAGE;
    }
    if (pathName.includes('/groups')) {
      return CurrentPage.GROUP_THREADS;
    }
    return CurrentPage.THREADS;
  }, []);

  const communicationChannelId = useMemo(
    () =>
      [CurrentPage.GROUP_THREADS, CurrentPage.THREADS].includes(currentPage)
        ? currentChannel?.id
        : undefined,
    [currentChannel, currentPage]
  );

  const customerId = useMemo(
    () =>
      currentPage === CurrentPage.THREADS
        ? currentChannel?.customerId || actionDrawer?.customerId
        : [
              CurrentPage.SEARCH_AND_ADD_PRODUCT,
              CurrentPage.CUSTOMERS_PAGE,
              CurrentPage.GROUP_THREADS,
            ].includes(currentPage)
          ? selectedCustomer?.id
          : '',
    [actionDrawer, currentChannel, currentPage, selectedCustomer]
  );

  const currentPoNumber = useMemo(
    () =>
      orderId && orderStatus === 'SubmittedByCustomer'
        ? cartAPIResponse?.data?.poNumber
        : cartAPIResponse?.data?.files?.find(
            (file: PoFile) => file?.number && file?.number.trim()
          )?.number,
    [cartAPIResponse, orderId, orderStatus]
  );

  const isAddingToCart = useMemo(() => {
    return (
      addToCartAPIResponse?.isLoading ||
      editOrderResponse?.isLoading ||
      replaceUnmappedProductAPIResponse?.isLoading
    );
  }, [
    addToCartAPIResponse,
    editOrderResponse,
    replaceUnmappedProductAPIResponse,
  ]);

  const pvidAddingToCart = useMemo(() => {
    return (
      addToCartAPIResponse?.originalArgs?.body?.lines?.[0]?.productVariantId ||
      editOrderResponse?.originalArgs?.body?.lines?.[0]?.productVariantId ||
      replaceUnmappedProductAPIResponse?.originalArgs?.body?.lines?.[0]
        ?.productVariantId
    );
  }, [
    addToCartAPIResponse,
    editOrderResponse,
    replaceUnmappedProductAPIResponse,
  ]);

  const onChangeValue = (
    name: keyof RowItem,
    value: string,
    rowIndex: number
  ) => {
    setDataRows((prevState) => {
      return prevState?.map((i, index) => {
        if (index === rowIndex) {
          return {
            ...i,
            [name]: value,
            ...(name === 'productTitle' ? { isUnmappedProduct: false } : {}),
          };
        }
        return i;
      });
    });
  };

  const onSelectProduct = async (selectedProduct: Product) => {
    const poFileId = productsInCart.find((p) => p.poFileId)?.poFileId;
    const orderId = actionDrawer?.entityId;
    if (selectedProduct?.productVariants?.[0]?.productVariantId && orderId) {
      const selectedLine: any = {
        quantity: null,
        productVariantId:
          selectedProduct?.productVariants?.[0]?.productVariantId,
        orderId: productsInCart?.find((p) => p.orderId)?.orderId,
      };
      onChangeQuantity(
        selectedLine,
        selectedProduct?.productVariants?.[0]?.minOrderQty,
        workspaceId,
        customerId || '',
        ActionIntention.CREATE
      );
    } else if (selectedProduct?.productVariants?.[0]?.productVariantId) {
      await addToCartAPI({
        body: {
          customerId: customerId || '',
          sellerWorkspaceId: workspaceId,
          source: 'whatsapp',
          poFileId: poFileId ? poFileId : '',
          communicationChannelId: communicationChannelId || undefined,
          lines: [
            {
              productVariantId:
                selectedProduct?.productVariants?.[0]?.productVariantId,
              quantity: selectedProduct?.productVariants?.[0]?.minOrderQty,
              operator: 'add',
            },
          ],
          ...(selectedPriceList.id
            ? { priceListId: selectedPriceList.id }
            : {}),
        },
        sellerWorkspaceId: workspaceId,
      })
        ?.unwrap()
        ?.then((res) => {
          const itemAddedToCart = res?.orders?.[0]?.orderLine?.find(
            (i) =>
              i?.productVariantId ===
              selectedProduct?.productVariants?.[0]?.productVariantId
          );
          if (itemAddedToCart) {
            let updatedRows: RowItem[] = dataRows?.map((rowItem, jindex) => {
              if (activeRow === jindex) {
                return {
                  ...rowItem,
                  productTitle: itemAddedToCart?.skuName,
                  price: Number(itemAddedToCart?.unitPrice),
                  discount: undefined,
                  qty: itemAddedToCart?.quantity,
                  total: Number(itemAddedToCart?.discountedLinePrice),
                  productVariantId: itemAddedToCart?.productVariantId,
                  discountedPrice: Number(itemAddedToCart?.discountedUnitPrice),
                  discountType: undefined,
                  poFileLineId: itemAddedToCart?.poFileLineId,
                  orderLineId: itemAddedToCart?.id,
                  poFileId: res?.orders?.[0]?.pofileId,
                  oldQty: itemAddedToCart?.quantity,
                  newPrice: Number(itemAddedToCart?.discountedUnitPrice),
                  isUnmappedProduct: itemAddedToCart?.productVariantId
                    ? false
                    : true,
                  baseUOM:
                    selectedProduct?.productVariants?.[0]?.baseUom || undefined,
                  additionalUOM:
                    selectedProduct?.productVariants?.[0]?.additionalUOM,
                  packSize: selectedProduct?.productVariants?.[0]?.packSize,
                };
              }
              return rowItem;
            });

            setDataRows(updatedRows);
            closeDropdown();
            setSearchKey('');
            callCartAPI();
            gridRef.current?.api?.setFocusedCell(activeRow, 'displayPrice');
            gridRef.current?.api?.startEditingCell({
              rowIndex: activeRow,
              colKey: 'displayPrice',
            });
          }
          if (res?.errors && res?.errors?.length !== 0) {
            let msg = res?.errors?.[0]?.msg;
            triggerToastMessage({
              message: msg,
              type: 'error',
            });
          }
        });
    }
  };

  const onReplaceProduct = async (selectedProduct: Product) => {
    if (selectedProduct?.productVariants?.[0]?.productVariantId) {
      const tempLine = dataRows?.[activeRow];
      const selectedLine: any = {
        quantity: tempLine?.qty,
        productVariantId: tempLine?.productVariantId,
        orderId: tempLine?.orderId,
        poFileLineId: tempLine?.poFileLineId,
        orderLineId: tempLine?.orderLineId,
        poFileId: tempLine?.poFileId,
      };
      const newProduct = {
        productVariantId: selectedProduct?.productVariants?.[0]?.id,
        moq: selectedProduct?.productVariants?.[0]?.minOrderQty,
      };
      if (selectedLine?.poFileLineId && selectedLine?.productVariantId) {
        onReplace(selectedLine, workspaceId, customerId || '', newProduct);
      } else {
        onReplaceUnMappedProduct(
          selectedLine,
          workspaceId,
          customerId || '',
          newProduct
        );
      }
    }
  };

  const onDeleteProduct = (selectedProduct: RowItem) => {
    const selectedLine: any = {
      quantity: selectedProduct?.qty,
      productVariantId: selectedProduct?.productVariantId,
      orderId: selectedProduct?.orderId,
      poFileLineId: selectedProduct?.poFileLineId,
      poFileId: selectedProduct?.poFileId,
    };
    if (selectedProduct?.productVariantId) {
      onDelete(selectedLine, workspaceId, customerId || '');
    } else {
      onDeleteUnmapped(selectedLine, workspaceId, customerId || '');
    }
  };

  const onProductTitleChange = (
    onChangeEvent: React.ChangeEvent<HTMLInputElement>,
    rowIndex: number
  ) => {
    onChangeValue('productTitle', onChangeEvent?.target?.value, rowIndex);
    setSearchKey(onChangeEvent?.target?.value);
  };

  const onQtyChange = (
    onChangeEvent: React.ChangeEvent<HTMLInputElement>,
    rowIndex: number
  ) => {
    onChangeValue('qty', onChangeEvent?.target?.value, rowIndex);
  };

  const onPriceChange = (
    onChangeEvent: React.ChangeEvent<HTMLInputElement>,
    rowIndex: number
  ) => {
    onChangeValue('newPrice', onChangeEvent?.target?.value, rowIndex);
  };

  const onQuantityBlur = (newQty: number, rowIndex: number) => {
    const selectedRow = dataRows?.[activeRow];
    if (newQty === selectedRow?.oldQty) return;
    const selectedLine: any = {
      quantity: null,
      productVariantId: selectedRow?.productVariantId,
      orderId: selectedRow?.orderId,
    };
    onChangeQuantity(selectedLine, newQty, workspaceId, customerId || '');
  };
  const onPriceBlur = (newPrice: number, rowIndex: number) => {
    const selectedRow = dataRows?.[rowIndex];
    const updatedPrice = toMinorCurrency(newPrice);
    if (
      selectedRow?.discountedPrice === updatedPrice ||
      selectedRow?.price === updatedPrice
    )
      return;
    const selectedLine: any = {
      quantity: null,
      productVariantId: selectedRow?.productVariantId,
      orderId: selectedRow?.orderId,
    };
    onChangePrice(
      selectedLine,
      selectedRow.qty,
      updatedPrice,
      workspaceId,
      customerId || ''
    );
  };

  const onApplyDiscount = (val: DiscountPayloadData, data: RowItem) => {
    const temp = data;
    const selectedProduct = {
      quantity: temp?.qty,
      productVariantId: temp?.productVariantId,
      orderId: temp?.orderId,
    };
    onApplyLineLevelDiscount(val?.discount, val?.discountType, selectedProduct);
  };

  const fetchProductsFromAPI = () => {
    listProductsAPI({
      workspaceId,
      params: {
        customerId: customerId || '',
        pageNo: 1,
        pageSize: 40,
      },
      body: {
        searchKey: searchKey,
        sortDirection: 'ASC',
        customerId: customerId || '',
        ...(selectedPriceList.id ? { priceListId: selectedPriceList.id } : {}),
      },
    });
  };

  const openDropdownForCell = useCallback(
    (rowIndex: number, colId: string, anchorEl: HTMLInputElement | null) => {
      if (!anchorEl) {
        setDropdownState((prev) => ({ ...prev, open: false }));
        return;
      }
      setSearchKey(anchorEl?.value);

      const rect = anchorEl.getBoundingClientRect();

      setDropdownState({
        open: true,
        rowIndex,
        colId,
        top: rect.bottom + 5,
        left: rect.left - 10,
      });
    },
    [setDropdownState]
  );

  const closeDropdown = useCallback(() => {
    setDropdownState((prev) => ({ ...prev, open: false }));
  }, []);

  const handleSearchChange = useCallback(
    (text: string) => {
      setSearchKey(text);
    },
    [setSearchKey]
  );
  const handleGridWrapperFocus = () => {
    const api = gridRef.current?.api;
    if (!api) return;
    const focusedCell = api.getFocusedCell();
    if (!focusedCell) {
      const nextRow = productsInCart.length;
      const nextCol = 'productTitle';

      setActiveRow(nextRow);
      setActiveCell(1);

      setTimeout(() => {
        api.setFocusedCell(nextRow, nextCol);
        api.startEditingCell({ rowIndex: nextRow, colKey: nextCol });
      }, 20);
    }
  };

  useEffect(() => {
    setSearchKey('');
    setDropdownState((prev) => {
      return {
        ...prev,
        open: false,
      };
    });
  }, [activeCell, activeRow]);

  useEffect(() => {
    if (searchKey?.length !== 0) {
      fetchProductsFromAPI();
      setDropdownState((prev) => {
        return {
          ...prev,
          open: true,
        };
      });
    } else {
      setDropdownState((prev) => {
        return {
          ...prev,
          open: false,
        };
      });
      setActiveProductItem(-1);
    }
  }, [searchKey]);

  useEffect(() => {
    if (dropdownState?.open && searchKey?.length === 0) {
      fetchProductsFromAPI();
    }
  }, [searchKey, dropdownState?.open]);

  useEffect(() => {
    let emptyLines: RowItem[] = Array.from(Array(30).keys()).map((i, index) => {
      return {
        rowId: `empty-${index}`,
        productTitle: '',
        price: undefined,
        discount: 0,
        qty: 0,
        total: undefined,
        action: '',
        productVariantId: undefined,
        orderId: undefined,
        isLoading: false,
        discountedPrice: undefined,
        discountType: undefined,
        oldQty: 0,
        isUnmappedProduct: false,
        newPrice: 0,
        facets: [],
      };
    });
    setDataRows(emptyLines);
  }, []);

  useEffect(() => {
    if (workspaceId) {
      if (orderText) {
        const activity = {
          type: 'create',
          intent: 'order',
          conversation: { id: uuidv4() },
          channelId: currentChannel?.id,
          inviteId: customerId,
          workspaceId: workspaceId,
          sellerInviteId: userInviteId,
          text: orderText,
        };
        const formData = new FormData();
        formData.append('activity', JSON.stringify(activity));
        publishToBotAPI({
          body: { formData: formData, sellerWorkspaceId: workspaceId },
        })
          .unwrap()
          .then((res: any) => {
            dispatch(
              updateChatActionDrawer({
                open: true,
                type: ChatActionType.CREATE_ORDER,
                customerId: customerId || actionDrawer?.customerId,
                orderText: undefined,
              })
            );
          });
      } else {
        callCartAPI();
      }
    }
  }, [workspaceId]);

  useEffect(() => {
    if (publishToBotAPIResponse?.isSuccess) {
      callCartAPI();
    }
  }, [publishToBotAPIResponse]);

  useEffect(() => {
    if (activeRow !== -1 && triggerFooterKeyboardEvent) {
      setTriggerFooterKeyboardEvents(false);
      setFooterFocusedAction(null);
    }
  }, [activeRow, triggerFooterKeyboardEvent]);

  useEffect(() => {
    const lines: RowItem[] = productsInCart?.map((line, index) => {
      return {
        rowId: `line-${line.productVariantId ?? line.id ?? index}`,
        productTitle: line?.product?.description || '<Invalid Name>',
        price: Number(line?.unitPrice),
        discount: line?.lineDiscount?.discount
          ? line?.lineDiscount?.discountType === 'percent'
            ? Number(line?.lineDiscount?.discount)
            : toMajorCurrency(Number(line?.lineDiscount?.discount))
          : undefined,
        qty: line?.quantity,
        total: Number(line?.discountedLinePrice) || 0,
        action: '',
        productVariantId: line?.productVariantId,
        orderId: line?.orderId,
        isLoading: false,
        discountedPrice: Number(line?.discountedUnitPrice),
        discountType: line?.lineDiscount?.discountType,
        poFileLineId: line?.id,
        orderLineId: line?.orderLineId,
        poFileId: line?.poFileId,
        oldQty: line?.quantity,
        newPrice: Number(line?.discountedUnitPrice),
        isUnmappedProduct: line?.productVariantId ? false : true,
        additionalUOM: line?.product?.additionalUOM || undefined,
        baseUOM: line?.product?.baseUOM || 'PCS',
        packSize: line?.product?.packSize || 1,
        facets: line?.facets || [],
      };
    });
    let emptyLines: RowItem[] = Array.from(
      Array(Math.max(30 - lines?.length, 10))?.keys()
    )?.map((i, index) => {
      return {
        rowId: `empty-${lines.length + index}`,
        productTitle: '',
        price: undefined,
        discount: undefined,
        qty: 0,
        total: undefined,
        action: '',
        productVariantId: undefined,
        orderId: 0,
        isLoading: false,
        discountedPrice: undefined,
        discountType: undefined,
        oldQty: 0,
        newPrice: 0,
        facets: [],
        isUnmappedProduct: false,
      };
    });
    setDataRows(() => {
      return [...lines, ...emptyLines];
    });
  }, [productsInCart]);

  useEffect(() => {
    if (editOrderResponse?.isSuccess) {
      callCartAPI();
      setSearchKey('');
      if (
        (editOrderResponse?.originalArgs?.body?.lines?.[0]?.poFileLineId ||
          editOrderResponse?.originalArgs?.actionIntention ===
            ActionIntention.CREATE) &&
        editOrderResponse?.originalArgs?.actionIntention !==
          ActionIntention.DELETE
      ) {
        setActiveCell(2);
      }
      if (
        editOrderResponse?.originalArgs?.actionIntention ===
        ActionIntention.REPLACE
      ) {
        setTimeout(() => {
          gridRef.current?.api?.setFocusedCell(activeRow, 'displayPrice');
          gridRef.current?.api?.startEditingCell({
            rowIndex: activeRow,
            colKey: 'displayPrice',
          });
        }, 50);
      }
      if (
        editOrderResponse?.originalArgs?.actionIntention ===
        ActionIntention.DELETE
      ) {
        setTimeout(() => {
          gridRef.current?.api?.setFocusedCell(activeRow, 'productTitle');
        }, 50);
      }
      if (
        editOrderResponse?.originalArgs?.actionIntention ===
        ActionIntention.LINE_LEVEL_DISCOUNT
      ) {
        setTimeout(() => {
          gridRef.current?.api?.setFocusedCell(activeRow, 'qty');
        }, 50);
      }
    }
    if (editOrderResponse?.isError) {
      triggerToastMessage({
        message: 'Something went wrong!',
        type: 'error',
      });
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (editOrderResponse?.isLoading) {
      setDataRows((prevState) => {
        return prevState?.map((i) => {
          if (
            (i?.productVariantId &&
              i?.productVariantId ===
                editOrderResponse?.originalArgs?.body?.lines?.[0]
                  ?.productVariantId) ||
            (i?.poFileLineId &&
              i?.poFileLineId ===
                editOrderResponse?.originalArgs?.body?.lines?.[0]?.poFileLineId)
          ) {
            return {
              ...i,
              isLoading: true,
            };
          }
          return {
            ...i,
          };
        });
      });
    } else {
      setDataRows((prevState) => {
        return prevState?.map((i) => {
          return {
            ...i,
            isLoading: false,
          };
        });
      });
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (
      listProductsAPIResponse?.isSuccess &&
      listProductsAPIResponse?.data?.products?.length > 0 &&
      dropdownState?.open
    ) {
      if (activeProductItem === -1) {
        setActiveProductItem(0);
      }
    }
  }, [listProductsAPIResponse, dropdownState]);

  useEffect(() => {
    if (replaceUnmappedProductAPIResponse?.isSuccess) {
      setActiveCell(2);
    }
    if (replaceUnmappedProductAPIResponse?.isError) {
      triggerToastMessage({
        message: 'Something went wrong!',
        type: 'error',
      });
    }
  }, [replaceUnmappedProductAPIResponse]);
  const defaultCellStyles = useMemo(() => {
    return {
      fontSize: '14px',
      padding: '0 10px',
      display: 'flex',
      alignItems: 'center',
    };
  }, []);
  /** 🔹 COLUMN DEFS for AG-GRID */
  const columnDefs = useMemo<ColDef<any>[]>(() => {
    return [
      {
        headerName: '#',
        field: 'index',
        maxWidth: 50,
        colId: 'workbook-row-number',
        cellRenderer: (params: ICellRendererParams<any>) =>
          (params.node.rowIndex || 0) + 1,
        cellClass: 'create-order-workbook-table-grey-text primary-font-regular',
        cellStyle: {
          ...defaultCellStyles,
          borderRight: '2px solid #e4e8f0',
          justifyContent: 'center',
          color: '#8c8c8c',
        },
        headerStyle: {
          borderRight: '2px solid #e4e8f0',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        },
        suppressNavigable: true,
        resizable: false,
      },
      {
        headerName: 'Product Title',
        field: 'productTitle',
        flex: 2,
        editable: true,
        cellEditor: ProductTitleEditorAutoComplete,
        cellClass: (params) =>
          params.data.isUnmappedProduct
            ? 'create-order-workbook-table-input unmapped-product primary-font-regular'
            : 'create-order-workbook-table-input primary-font-regular',
        cellStyle: { ...defaultCellStyles },
        suppressKeyboardEvent: (params) => {
          const { event, editing, column } = params;
          const key = event.key;

          // only care about this column while editing
          if (!editing || column.getColId() !== 'productTitle') return false;

          // ❗ Let MUI Autocomplete fully handle Enter & navigation keys
          if (
            key === 'Enter' ||
            key === 'ArrowUp' ||
            key === 'ArrowDown' ||
            key === 'ArrowLeft' ||
            key === 'ArrowRight'
          ) {
            return true; // grid: "do nothing for this key"
          }

          if (editing) {
            if (key === 'Escape') {
              params.event.stopPropagation();
              return false;
            }
          }
          return false;
        },
        cellRenderer: ProductTitleRenderer,
        headerStyle: {
          borderRight: '1px solid #e4e8f0',
        },
      },
      {
        headerName: 'Price',
        field: 'displayPrice',
        editable: isUserAllowedToEditPrice,
        width: 120,
        cellEditor: 'priceEditor',
        cellRenderer: 'priceRenderer',
        cellClass: 'price-input-field primary-font-regular',
        cellStyle: { ...defaultCellStyles },
        suppressKeyboardEvent: (params) => {
          const isEditing = params.editing;
          const key = params.event.key;

          if (isEditing) {
            if (key === 'Escape') {
              params.event.stopPropagation();
              return false;
            }
          }

          return false;
        },
        headerStyle: {
          borderRight: '1px solid #e4e8f0',
        },
      },
      {
        headerName: 'Discount',
        field: 'discount',
        width: 120,
        cellRenderer: 'discountRenderer',
        cellStyle: { ...defaultCellStyles },
        suppressNavigable: false,
        headerStyle: {
          borderRight: '1px solid #e4e8f0',
        },
      },
      {
        headerName: 'Qty',
        field: 'qty',
        editable: true,
        cellEditor: QtyEditor,
        width: 120,
        cellRenderer: 'qtyDisplay',
        cellClass: 'create-order-workbook-table-input primary-font-regular',
        cellStyle: { ...defaultCellStyles },
        suppressKeyboardEvent: (params) => {
          const { event, editing, column } = params;
          const key = event.key;

          // only care about this column while editing
          if (!editing || column.getColId() !== 'qty') return false;

          // ❗ Let MUI Autocomplete fully handle Enter & navigation keys
          if (
            key === 'Enter' ||
            key === 'ArrowUp' ||
            key === 'ArrowDown' ||
            key === 'ArrowLeft' ||
            key === 'ArrowRight'
          ) {
            return true; // grid: "do nothing for this key"
          }

          if (editing) {
            if (key === 'Escape') {
              params.event.stopPropagation();
              return false;
            }
          }

          return false;
        },
        headerStyle: {
          borderRight: '1px solid #e4e8f0',
        },
      },
      {
        headerName: 'Total',
        field: 'total',
        width: 120,
        valueFormatter: (params) => {
          const row = params.data;
          if (isUndefined(row?.total)) {
            return '';
          }
          if (isUndefined(row?.productVariantId)) {
            return '-';
          }
          return getFormattedAmount(row?.total);
        },
        cellClass: 'create-order-workbook-table-grey-text primary-font-regular',
        cellStyle: { ...defaultCellStyles },
        suppressNavigable: true,
        headerStyle: {
          borderRight: '1px solid #e4e8f0',
        },
      },
      {
        headerName: 'Action',
        field: 'action',
        width: 60,
        cellRenderer: 'deleteRenderer',
        cellClass: 'create-order-workbook-table-delete primary-font-regular',
        cellStyle: { ...defaultCellStyles },
        resizable: false,
      },
    ];
  }, [isUserAllowedToEditPrice, defaultCellStyles]);

  /** 🔹 When qty/price change from grid editing */
  const handleCellValueChanged = useCallback(
    (params: any) => {
      const { colDef, data, newValue } = params;

      // keep local row state in sync
      setDataRows((prev) =>
        prev.map((row, i) =>
          i === params.node.rowIndex
            ? { ...row, [colDef.field as string]: newValue }
            : row
        )
      );

      // qty update → call qty API
      if (colDef.field === 'qty') {
        if (!data?.productVariantId) return;
        const selectedLine: any = {
          quantity: null,
          productVariantId: data.productVariantId,
          orderId: data.orderId,
        };
        const qty = Number(newValue || 0);
        onChangeQuantity(
          selectedLine,
          qty,
          data?.sellerWorkspaceId || '',
          customerId || ''
        );
      }

      // price update → call price API
      if (colDef.field === 'displayPrice') {
        if (!data?.productVariantId) return;
        const selectedLine: any = {
          quantity: null,
          productVariantId: data.productVariantId,
          orderId: data.orderId,
        };
        const majorVal = Number(newValue || 0);
        const minorVal = toMinorCurrency(majorVal);
        onChangePrice(
          selectedLine,
          data.qty,
          minorVal,
          data?.sellerWorkspaceId || '',
          customerId || ''
        );
      }
    },
    [setDataRows, onChangeQuantity, onChangePrice, customerId]
  );

  /** 🔹 Keep your own active cell info (optional) */
  const handleCellFocused = useCallback(
    (event: any) => {
      if (event.rowIndex != null) {
        setActiveRow(event.rowIndex);
      }
      if (event.column != null) {
        // we can map colId → number if you still want 1..6 mapping
        setActiveCell(0);
      }
      if (event?.column?.colId !== 'productTitle') {
        setDropdownState((prev) => {
          return {
            ...prev,
            open: false,
          };
        });
      }
    },
    [setActiveRow, setActiveCell]
  );

  /** 🔹 Delete using keyboard Delete when on Action/row */
  const handleCellKeyDown = useCallback(
    (
      event:
        | CellKeyDownEvent<any, any, any>
        | FullWidthCellKeyDownEvent<any, any>
    ) => {
      const key = (event?.event as KeyboardEvent)?.key;
      const colField = (event as any)?.colDef?.field;
      const rowData = event?.node.data;

      // Delete key
      if (key === 'Delete') {
        onDeleteProduct(rowData);
        return;
      }

      if (key === 'Backspace' && colField === 'discount') {
        onApplyDiscount({ discount: 0, discountType: 'percent' }, rowData);
        return;
      }

      // Escape when dropdown is open
      if (key === 'Escape' && dropdownState.open) {
        event?.event?.stopPropagation();
        closeDropdown();
        return;
      }

      // Tab from empty row to footer
      const isEmptyRow = !rowData?.productVariantId && !rowData?.poFileLineId;

      if (
        key === 'Tab' &&
        !(event.event as KeyboardEvent).shiftKey &&
        !dropdownState.open &&
        isEmptyRow
      ) {
        if (cartAPIResponse?.data?.files?.length === 0) return;
        event?.event?.preventDefault();
        event?.event?.stopPropagation();

        // Clear grid focus and stop editing
        gridRef.current?.api?.clearFocusedCell();
        gridRef.current?.api?.stopEditing();

        // Trigger footer focus
        setTriggerFooterKeyboardEvents(true);
        setActiveRow(-1);
        setActiveCell(-1);

        if (orderStatus === 'SubmittedByCustomer') {
          setFooterFocusedAction(FooterFocusedAction.APPROVE_SUBMITTED);
        } else {
          setFooterFocusedAction(FooterFocusedAction.CHECKOUT);
        }
        const checkoutButton = document.getElementById(
          'workbook-order-checkout-button'
        );
        if (checkoutButton) {
          checkoutButton.focus();
        }
        return;
      }
      if (key === 'Tab' && cartAPIResponse?.data?.files?.length === 0) {
        event?.event?.preventDefault();
        event?.event?.stopPropagation();
        return;
      }
    },
    [
      closeDropdown,
      dropdownState.open,
      onDeleteProduct,
      onApplyDiscount,
      currentPoNumber,
    ]
  );

  const onClickProduct = (item: Product) => {
    const isReplace =
      dataRows[activeRow]?.productVariantId ||
      dataRows[activeRow]?.poFileLineId;
    if (isReplace) {
      onReplaceProduct(item);
    } else {
      onSelectProduct(item);
    }
  };

  return {
    showKeys,
    setShowKeys,
    searchKey,
    setSearchKey,
    activeCell,
    setActiveCell,
    activeRow,
    setActiveRow,
    dataRows,
    setDataRows,
    onChangeValue,
    onSelectProduct,
    onDeleteProduct,
    onReplaceProduct,
    listProductsAPIResponse,
    addToCartAPIResponse,
    onProductTitleChange,
    onQtyChange,
    cartAPIResponse,
    dropdownRef,
    activeProductItem,
    dropdownListItemsRef,
    tdRef,
    onQuantityBlur,
    onApplyDiscount,
    openDiscountForRowIndex,
    setOpenDiscountForRowIndex,
    triggerFooterKeyboardEvent,
    footerFocusedAction,
    setTriggerFooterKeyboardEvents,
    setFooterFocusedAction,
    onPriceBlur,
    onPriceChange,
    isUserAllowedToEditPrice,
    tableRef,
    publishToBotAPIResponse,
    selected,
    setSelected,
    customerId,
    columnDefs,
    handleCellFocused,
    handleCellKeyDown,
    handleCellValueChanged,
    setActiveProductItem,
    listProductsAPI,
    openDropdownForCell,
    closeDropdown,
    handleSearchChange,
    dropdownState,
    setDropdownState,
    onClickProduct,
    gridRef,
    isAddingToCart,
    pvidAddingToCart,
    handleGridWrapperFocus,
    fetchProductsFromAPI,
    selectedPriceList,
    setSelectedPriceList,
  };
};
