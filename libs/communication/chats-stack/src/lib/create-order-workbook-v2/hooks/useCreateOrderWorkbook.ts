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
  usePublishToBotMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { isUndefined, set } from 'lodash';
import { RowItem } from '../model';
import { scrollToItem } from '@zonofi/shared';
import { DiscountPayloadData } from '@zonofi/seller-design-system';
import { FooterFocusedAction } from '../../chat-action-drawer/drawers/chat-action-create-order/hooks/interface';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { v4 as uuidv4 } from 'uuid';
import {
  ChatActionType,
  getFormattedAmount,
  toMinorCurrency,
} from '@zonofi/common';
import { ColDef, ICellRendererParams } from 'ag-grid-community';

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
}
export enum CurrentPage {
  THREADS = 'THREADS',
  SEARCH_AND_ADD_PRODUCT = 'SEARCH_AND_ADD_PRODUCT',
  CUSTOMERS_PAGE = 'CUSTOMERS_PAGE',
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
}: useCreateOrderWorkbookProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const tdRef = useRef<HTMLTableCellElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const dropdownListItemsRef = useRef<any[]>([]);

  const userInviteId = useAppSelector(getUserInviteId);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { orderText } = actionDrawer;

  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const isUserAllowedToEditPrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);
  const [selected, setSelected] = useState<number>(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showKeys, setShowKeys] = useState(true);
  const [searchKey, setSearchKey] = useState('');
  const [activeCell, setActiveCell] = useState<number>(1);
  const [activeRow, setActiveRow] = useState<number>(0);
  const [dataRows, setDataRows] = useState<RowItem[]>([]);
  const [activeProductItem, setActiveProductItem] = useState(-1);
  const [dropDownMaxHeight, setDropdownMaxHeight] = useState(260);
  const [openDiscountForRowIndex, setOpenDiscountForRowIndex] = useState<
    number | null
  >(null);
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
    return CurrentPage.THREADS;
  }, []);
  const customerId = useMemo(
    () =>
      currentPage === CurrentPage.THREADS
        ? currentChannel?.customerId || actionDrawer?.customerId
        : [
            CurrentPage.SEARCH_AND_ADD_PRODUCT,
            CurrentPage.CUSTOMERS_PAGE,
          ].includes(currentPage)
        ? selectedCustomer?.id
        : '',
    [actionDrawer, currentChannel, currentPage, selectedCustomer]
  );
  const currentPoNumber = useMemo(
    () =>
      cartAPIResponse?.data?.files?.find(
        (file: PoFile) => file?.number && file?.number.trim()
      )?.number,
    [cartAPIResponse]
  );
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
          lines: [
            {
              productVariantId:
                selectedProduct?.productVariants?.[0]?.productVariantId,
              quantity: selectedProduct?.productVariants?.[0]?.minOrderQty,
              operator: 'add',
            },
          ],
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
            setDataRows((prevState) => {
              return prevState?.map((rowItem, jindex) => {
                if (activeRow === jindex) {
                  return {
                    ...rowItem,
                    productTitle: itemAddedToCart?.skuName,
                    price: Number(itemAddedToCart?.unitPrice),
                    discount: undefined,
                    qty: itemAddedToCart?.quantity,
                    total: Number(itemAddedToCart?.discountedLinePrice),
                    productVariantId: itemAddedToCart?.productVariantId,
                    discountedPrice: Number(
                      itemAddedToCart?.discountedUnitPrice
                    ),
                    discountType: undefined,
                    poFileLineId: itemAddedToCart?.poFileLineId,
                    orderLineId: itemAddedToCart?.id,
                    poFileId: res?.orders?.[0]?.pofileId,
                    oldQty: itemAddedToCart?.quantity,
                    newPrice: Number(itemAddedToCart?.discountedUnitPrice),
                    isUnmappedProduct: itemAddedToCart?.productVariantId
                      ? false
                      : true,
                  };
                }
                return rowItem;
              });
            });
            setActiveCell(2);
            // setActiveRow(activeRow + 1);
            setSearchKey('');
            callCartAPI();
          }
        });
    }
  };
  console.log('activeCell', activeCell);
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

  const onDeleteProduct = (rowIndex: number) => {
    const selectedProduct = dataRows?.[rowIndex];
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
  console.log('dataRows', dataRows);
  const handleKeyPress = (
    onKeyDownEvent:
      | React.KeyboardEvent<HTMLInputElement>
      | React.KeyboardEvent<HTMLButtonElement>,
    rowIndex: number
  ) => {
    if (openDiscountForRowIndex !== null) return;
    if (onKeyDownEvent.key === 'Escape') {
      onKeyDownEvent.preventDefault();
      return;
    } else if (onKeyDownEvent.key === 'ArrowRight') {
      onKeyDownEvent.preventDefault();
      console.log('keyboardEvent right:', activeCell);
      if (dataRows?.[rowIndex]?.productVariantId) {
        if (activeCell === 1) {
          setActiveCell(2);
        } else if (activeCell === 2) {
          setActiveCell(3);
        } else if (activeCell === 3) {
          if (openDiscountForRowIndex) setOpenDiscountForRowIndex(null);
          setActiveCell(4);
        } else if (activeCell === 4) {
          setActiveCell(6);
        }
      } else if (dataRows?.[rowIndex]?.poFileLineId) {
        if (activeCell === 1) {
          setActiveCell(6);
        }
      }
      return;
    } else if (onKeyDownEvent.key === 'ArrowLeft') {
      onKeyDownEvent.preventDefault();
      if (
        !dataRows?.[rowIndex]?.productVariantId &&
        dataRows?.[rowIndex]?.poFileLineId &&
        activeCell === 6
      ) {
        setActiveCell(1);
      } else if (activeCell === 6) {
        setActiveCell(4);
      } else if (activeCell === 4) {
        setActiveCell(3);
      } else if (activeCell === 3) {
        if (openDiscountForRowIndex) setOpenDiscountForRowIndex(null);
        setActiveCell(2);
      } else if (activeCell === 2) {
        setActiveCell(1);
      }
      return;
    } else if (onKeyDownEvent.key === 'ArrowUp') {
      onKeyDownEvent.preventDefault();
      if (activeRow === 0) {
        return;
      }
      if (showDropdown) return;
      if (openDiscountForRowIndex) setOpenDiscountForRowIndex(null);
      const nextIndex = activeRow - 1;
      setActiveRow(nextIndex);
    } else if (onKeyDownEvent.key === 'ArrowDown') {
      onKeyDownEvent.preventDefault();
      if (productsInCart?.length === 0) return;
      if (openDiscountForRowIndex) setOpenDiscountForRowIndex(null);

      if (showDropdown) {
        console.log('dropdown is open');
        dropdownRef?.current?.focus();
        return;
      }
      if (activeRow === productsInCart?.length) {
        setTriggerFooterKeyboardEvents(true);
        setActiveRow(-1);
        setActiveCell(-1);
        if (currentPoNumber) {
          setFooterFocusedAction(FooterFocusedAction.MODIFY_PO_NUMBER);
        } else {
          setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
        }
        return;
      }
      const nextIndex = activeRow + 1;
      if (isUndefined(dataRows?.[nextIndex]?.productVariantId)) {
        setActiveCell(1);
      }
      setActiveRow(nextIndex);
    } else if (onKeyDownEvent.key === 'Enter') {
      if (showDropdown) return;
      if (activeCell === 1 && activeProductItem === -1) {
        setSearchKey(dataRows?.[activeRow]?.productTitle);
        setShowDropdown(true);
        return;
      }
      if (activeCell === 6) {
        onDeleteProduct(rowIndex);
        return;
      }
      if (activeCell === 3) return;
      const selectedRow = dataRows?.[activeRow];
      const newQty = selectedRow?.qty;
      const selectedLine: any = {
        quantity: null,
        productVariantId: selectedRow?.productVariantId,
        orderId: selectedRow?.orderId,
      };
      onChangeQuantity(selectedLine, newQty, workspaceId, customerId || '');
    } else if (onKeyDownEvent.key === 'Delete') {
      if (activeCell === 3) {
        onApplyDiscount({ discount: 0, discountType: 'percent' }, activeRow);
      } else {
        onDeleteProduct(rowIndex);
      }
    }
  };

  const mainWindowKeyboardHandler = (e: KeyboardEvent) => {
    if (openDiscountForRowIndex !== null) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (activeProductItem > 0) {
        const nextIndex = activeProductItem - 1;
        scrollToItem(dropdownRef, dropdownListItemsRef, nextIndex);
        setActiveProductItem(nextIndex);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (
        listProductsAPIResponse?.data?.products &&
        activeProductItem ===
          listProductsAPIResponse?.data?.products?.length - 1
      ) {
        return;
      }
      const nextIndex = activeProductItem + 1;
      scrollToItem(dropdownRef, dropdownListItemsRef, nextIndex);
      setActiveProductItem(nextIndex);
    } else if (e.key === 'Enter') {
      if (
        activeProductItem !== -1 &&
        showDropdown &&
        listProductsAPIResponse?.data?.products
      ) {
        let isAddingSameProduct = dataRows?.find(
          (i) =>
            i?.productVariantId ===
            listProductsAPIResponse?.data?.products?.[activeProductItem]
              ?.productVariants?.[0]?.productVariantId
        );
        if (isAddingSameProduct) {
          console.log('isAddingSameProduct: ', isAddingSameProduct);
          return;
        } else {
          const isReplaceProduct =
            dataRows?.[activeRow]?.productVariantId ||
            dataRows?.[activeRow]?.poFileLineId;
          console.log('isReplaceProduct: ', isReplaceProduct);
          if (isReplaceProduct) {
            // Replace Product
            console.log('replace product');
            onReplaceProduct(
              listProductsAPIResponse?.data?.products?.[activeProductItem]
            );
          } else {
            onSelectProduct(
              listProductsAPIResponse?.data?.products?.[activeProductItem]
            );
          }
        }
      } else if (activeCell === 6) {
        onDeleteProduct(activeRow);
      } else if (activeCell === 3) {
        setOpenDiscountForRowIndex(activeRow);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (showDropdown) {
        e.stopPropagation();
      }
      setShowDropdown(false);
      setActiveProductItem(-1);
    } else if (e.shiftKey && e.key === 'Tab') {
      e.preventDefault();
      if (
        triggerFooterKeyboardEvent &&
        (footerFocusedAction === FooterFocusedAction.MODIFY_PO_NUMBER ||
          footerFocusedAction === FooterFocusedAction.ADD_PO_NUMBER)
      ) {
        setTriggerFooterKeyboardEvents(false);
        setFooterFocusedAction(null);
        setActiveRow(productsInCart?.length);
        setActiveCell(1);
        return;
      } else if (
        triggerFooterKeyboardEvent &&
        footerFocusedAction === FooterFocusedAction.DISCOUNT
      ) {
        if (currentPoNumber) {
          setFooterFocusedAction(FooterFocusedAction.MODIFY_PO_NUMBER);
        } else {
          setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
        }
        return;
      } else if (
        triggerFooterKeyboardEvent &&
        footerFocusedAction === FooterFocusedAction.CHECKOUT
      ) {
        setFooterFocusedAction(FooterFocusedAction.DISCOUNT);
        return;
      }
      if (openDiscountForRowIndex) setOpenDiscountForRowIndex(null);
      if (activeCell === 4) {
        setActiveCell(3);
      } else if (activeCell === 3) {
        setActiveCell(2);
      } else if (activeCell === 2) {
        setActiveCell(1);
      } else if (activeCell === 1) {
        if (activeRow === 0) {
          return;
        }
        const nextIndex = activeRow - 1;
        setActiveRow(nextIndex);
        setActiveCell(6);
      } else {
        if (
          !dataRows?.[activeRow]?.productVariantId &&
          dataRows?.[activeRow]?.poFileLineId
        ) {
          setActiveCell(1);
        } else {
          setActiveCell(4);
        }
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      console.log('tab pressed main');
      console.log('activeCell: ', activeCell);
      console.log('activeRow: ', activeRow, dataRows);
      if (productsInCart?.length === 0) return;
      if (openDiscountForRowIndex) setOpenDiscountForRowIndex(null);
      if (activeRow >= productsInCart?.length) {
        setActiveRow(-1);
        setActiveCell(-1);
        setTriggerFooterKeyboardEvents(true);
        if (currentPoNumber) {
          setFooterFocusedAction(FooterFocusedAction.MODIFY_PO_NUMBER);
        } else {
          setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
        }
        return;
      }
      if (activeCell === 6) {
        setActiveCell(1);
        if (activeRow === dataRows?.length - 1) {
          return;
        } else {
          const nextIndex = activeRow + 1;
          setActiveRow(nextIndex);
        }
      } else if (activeCell === 1) {
        if (dataRows?.[activeRow]?.productVariantId) {
          setActiveCell(2);
        } else if (dataRows?.[activeRow]?.poFileLineId) {
          setActiveCell(6);
        }
      } else if (activeCell === 2) {
        if (dataRows?.[activeRow]?.productVariantId) {
          setActiveCell(3);
        }
      } else if (activeCell === 3) {
        if (dataRows?.[activeRow]?.productVariantId) {
          setActiveCell(4);
        } else if (dataRows?.[activeRow]?.poFileLineId) {
          setActiveCell(6);
        }
      } else if (activeCell === 4) {
        if (dataRows?.[activeRow]?.productVariantId) {
          setActiveCell(6);
        }
      }
    }
  };

  const onQuantityBlur = () => {
    const selectedRow = dataRows?.[activeRow];
    if (selectedRow?.qty === selectedRow?.oldQty) return;
    const newQty = selectedRow?.qty;
    const selectedLine: any = {
      quantity: null,
      productVariantId: selectedRow?.productVariantId,
      orderId: selectedRow?.orderId,
    };
    onChangeQuantity(selectedLine, newQty, workspaceId, customerId || '');
  };
  const onPriceBlur = () => {
    const selectedRow = dataRows?.[activeRow];
    if (selectedRow?.discountedPrice === selectedRow?.newPrice) return;
    const newPrice = toMinorCurrency(selectedRow?.newPrice);
    const selectedLine: any = {
      quantity: null,
      productVariantId: selectedRow?.productVariantId,
      orderId: selectedRow?.orderId,
    };
    console.log('selectedLine: ', selectedLine, newPrice);
    onChangePrice(
      selectedLine,
      selectedRow.qty,
      newPrice,
      workspaceId,
      customerId || ''
    );
  };

  const onApplyDiscount = (val: DiscountPayloadData, rowIndex: number) => {
    const temp = dataRows?.[rowIndex];
    const selectedProduct = {
      quantity: temp?.qty,
      productVariantId: temp?.productVariantId,
      orderId: temp?.orderId,
    };
    onApplyLineLevelDiscount(val?.discount, val?.discountType, selectedProduct);
  };

  useEffect(() => {
    setSearchKey('');
    setShowDropdown(false);
  }, [activeCell, activeRow]);

  useEffect(() => {
    if (searchKey?.length !== 0) {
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
        },
      });
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
      setActiveProductItem(-1);
    }
  }, [searchKey]);

  useEffect(() => {
    if (showDropdown && searchKey?.length === 0) {
      listProductsAPI({
        workspaceId,
        params: {
          customerId: customerId || '',
          pageNo: 1,
          pageSize: 40,
        },
        body: {
          sortDirection: 'ASC',
          customerId: customerId || '',
        },
      });
    }
  }, [searchKey, showDropdown]);

  useEffect(() => {
    setDataRows(() => {
      return Array.from(Array(30).keys()).map((i, index) => {
        return {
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
        };
      });
    });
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
    const lines = productsInCart?.map((line) => {
      return {
        productTitle: line?.product?.description || '<Invalid Name>',
        price: Number(line?.unitPrice),
        discount: Number(line?.lineDiscount?.discount) || undefined,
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
      };
    });
    setDataRows(() => {
      return [
        ...lines,
        ...Array.from(Array(30).keys()).map((i, index) => {
          return {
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
            isUnmappedProduct: false,
          };
        }),
      ];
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

  // useEffect(() => {
  //   document.addEventListener('keydown', mainWindowKeyboardHandler);
  //   return () => {
  //     document.removeEventListener('keydown', mainWindowKeyboardHandler);
  //   };
  // }, [activeProductItem, activeCell, activeRow, dataRows]);

  // useEffect(() => {
  //   const calculateDropdownPosition = () => {
  //     if (tdRef.current && footerRef.current && dropdownRef.current) {
  //       const tdRect = tdRef.current.getBoundingClientRect();
  //       const footerRect = footerRef.current?.getBoundingClientRect();
  //       const dropdownRect = dropdownRef.current?.getBoundingClientRect();
  //       if (
  //         footerRect &&
  //         tdRect.bottom + dropdownRect.height > footerRect.top
  //       ) {
  //         setDropdownPosition('top');
  //       } else {
  //         setDropdownMaxHeight(260);
  //         setDropdownPosition('bottom');
  //       }
  //     }
  //   };

  //   if (activeCell === 1 && activeRow !== null && showDropdown) {
  //     calculateDropdownPosition();
  //     window.addEventListener('resize', calculateDropdownPosition);
  //     window.addEventListener('scroll', calculateDropdownPosition);
  //   }

  //   return () => {
  //     window.removeEventListener('resize', calculateDropdownPosition);
  //     window.removeEventListener('scroll', calculateDropdownPosition);
  //   };
  // }, [activeCell, activeRow, footerRef, dropdownRef, tableRef, showDropdown]);

  useEffect(() => {
    if (
      listProductsAPIResponse?.isSuccess &&
      listProductsAPIResponse?.data?.products?.length > 0 &&
      showDropdown
    ) {
      if (activeProductItem === -1) {
        setActiveProductItem(0);
      }
    }
  }, [listProductsAPIResponse, showDropdown]);

  // useEffect(() => {
  //   const handleClickOutside = (event: any) => {
  //     if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
  //       setShowDropdown(false);
  //     }
  //   };

  //   document.addEventListener('mousedown', handleClickOutside);
  //   return () => document.removeEventListener('mousedown', handleClickOutside);
  // }, []);

  useEffect(() => {
    if (replaceUnmappedProductAPIResponse?.isSuccess) {
      setActiveCell(2);
    }
  }, [replaceUnmappedProductAPIResponse]);

  /** 🔹 COLUMN DEFS for AG-GRID */
  const columnDefs = useMemo<ColDef<any>[]>(() => {
    return [
      {
        headerName: '#',
        field: 'index',
        maxWidth: 60,
        valueGetter: (params) => params?.node?.rowIndex + 1,
        cellClass: 'create-order-workbook-table-grey-text',
      },
      {
        headerName: 'Product Title',
        field: 'productTitle',
        flex: 2,
        editable: true,
        cellEditor: 'productTitleEditor',
        cellClass: (params) =>
          params.data.isUnmappedProduct
            ? 'create-order-workbook-table-input unmapped-product'
            : 'create-order-workbook-table-input',
      },
      {
        headerName: 'Price',
        field: 'displayPrice',
        editable: isUserAllowedToEditPrice,
        width: 120,
        cellEditor: 'priceEditor',
        cellRenderer: (params: ICellRendererParams<any>) => {
          const row = params.data;
          if (isUndefined(row?.price) && isUndefined(row?.discountedPrice)) {
            return '';
          }
          // const discountApplied = row?.discountedPrice !== row?.price;
          // if (discountApplied) {
          //   return (
          //     <div className="create-order-workbook-table-discount">
          //       <span>{getFormattedAmount(row?.discountedPrice)}</span>
          //       <span className="create-order-workbook-table-strike-price">
          //         {getFormattedAmount(row?.price)}
          //       </span>
          //     </div>
          //   );
          // }
          if (isUndefined(row?.productVariantId)) {
            return '-';
          }
          return getFormattedAmount(row?.price);
        },
        cellClass: 'price-input-field',
      },
      {
        headerName: 'Discount',
        field: 'discount',
        width: 120,
        cellRenderer: 'discountRenderer',
      },
      {
        headerName: 'Qty',
        field: 'qty',
        width: 100,
        editable: true,
        cellEditor: 'qtyEditor',
        cellClass: 'create-order-workbook-table-input',
      },
      {
        headerName: 'Total',
        field: 'total',
        flex: 1,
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
        cellClass: 'create-order-workbook-table-grey-text',
      },
      {
        headerName: 'Action',
        field: 'action',
        width: 80,
        cellRenderer: 'deleteRenderer',
        cellClass: 'create-order-workbook-table-delete',
      },
    ];
  }, [isUserAllowedToEditPrice]);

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
    },
    [setActiveRow, setActiveCell]
  );

  /** 🔹 Delete using keyboard Delete when on Action/row */
  const handleCellKeyDown = useCallback(
    (event: any) => {
      if (event.event.key === 'Delete') {
        const rowIndex = event.node.rowIndex;
        onDeleteProduct(rowIndex);
      }
    },
    [onDeleteProduct]
  );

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
    handleKeyPress,
    onProductTitleChange,
    onQtyChange,
    cartAPIResponse,
    dropdownRef,
    activeProductItem,
    showDropdown,
    setShowDropdown,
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
    dropDownMaxHeight,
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
  };
};
