import {
  CreateOrderResponse,
  PoOrderDetailsResponse,
  ProductVariants,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useEditOrderMutation,
  OrderLine,
  showToast,
  UpdateOrderRequest,
  ErrorVariants,
  useGetLoggedInUserType,
  OrderStatusEnum,
  useUpdateQtyOrRemapOrderMutation,
  useUpdateDiscountAndPriceOrderMutation,
  UpdatedLine,
  updateSelectedMessage,
} from '@zonofi/seller-rtk-store';
import { TableSkeleton, ThemeContext, WarningModal } from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import './view-order.scss';
import _, { isEmpty } from 'lodash';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { OrderData, OrderDataLine } from './interface';
import { DetailsHeader } from './details-header';
import { SummarySection } from './summary-section';
import { OrderDetails } from './order-details';
import { DrawerWrapper } from '../../drawer-wrapper';
import { OrderEditKeyboardShortcutInfo } from './order-edit-keyboard-shortcut-info';
import { ChatDetailsHeader } from './chat-details-header';

export const ChatActionViewOrderDrawer: React.FC<{
  isWindowComponent?: boolean;
  hideCloseIcon?: boolean;
  isZoAIScreen?: boolean;
  onOrderAccept?: (id: string) => void;
  onCloseOrderDetailsWindow?: () => void;
}> = ({
  isWindowComponent,
  hideCloseIcon,
  isZoAIScreen,
  onOrderAccept,
  onCloseOrderDetailsWindow,
}) => {
  const theme = useContext(ThemeContext).theme;
  const loggedInUser = useGetLoggedInUserType();

  const [data, setData] = useState<OrderData>();
  const [editLineId, setEditLineId] = useState<number | string>(-1);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [filteredData, setFilteredData] = useState<OrderDataLine[]>([]);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [searchActive, setSearchActive] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedPoLineId, setSelectedPoLineId] = useState<string>();
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [
    isEditOrderLevelDiscountInProgress,
    setIsEditOrderLevelDiscountInProgress,
  ] = useState<boolean>(false);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: orderId, customerId } = actionDrawer;

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchOrder, fetchOrderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, fetchPoFileResponse] = useGetTrackPODetailsMutation();
  const [editOrder, editOrderResponse] =
    useUpdateDiscountAndPriceOrderMutation();
  const [replaceOrderLine, replaceOrderLineResponse] =
    useUpdateQtyOrRemapOrderMutation();

  const isPoFile = _.isNaN(Number(orderId));

  const onReplace = (product: ProductVariants) => {
    const selectedLine = filteredData?.filter((line) => {
      return (
        line?.productVariantId === editLineId ||
        line?.poFileLineId === editLineId
      );
    })?.[0];
    const body = {
      customerId: customerId,
      lines: [
        {
          productVariantId: product?.id,
          poFileLineId: selectedLine?.poFileLineId,
          quantity: product?.minOrderQty,
          orderLineId: selectedLine?.orderLineId,
        },
      ],
      orderId:
        selectedLine?.orderId?.toString() ||
        filteredData?.find((x) => x.orderId)?.orderId?.toString(),
      poFileId: data?.poFileId,
    };

    replaceOrderLine({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: body,
    });
  };

  const onIncrementDecrement = () => {
    const selectedLine = filteredData?.filter((line) => {
      return line?.productVariantId === editLineId;
    })?.[0];

    editOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: selectedLine?.newQty,
            productVariantId: selectedLine?.productVariantId,
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const onAddNewProduct = (selectedProduct: ProductVariants) => {
    let body: any = {
      customerId: customerId,
      lines: [
        {
          quantity: selectedProduct?.minOrderQty,
          productVariantId: selectedProduct?.productVariantId,
          unitPrice: selectedProduct?.price,
        },
      ],
    };
    if (isPoFile) {
      body = {
        ...body,
        orderId: filteredData?.find((line) => line?.orderId)?.orderId,
      };
    } else {
      body = { ...body, orderId: orderId };
    }
    editOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: body,
    });
  };

  const onSaveChanges = (
    updatedLine: OrderDataLine,
    isPriceUpdated?: boolean,
    type?: 'price' | 'quantity' | 'discount' | 'remap'
  ) => {
    let lines: UpdatedLine = {
      quantity: updatedLine?.newQty,
      productVariantId: updatedLine?.productVariantId,
    };
    if (isPriceUpdated) {
      lines = {
        ...lines,
        unitPrice: updatedLine?.newPrice,
      };
    } else {
      lines = {
        ...lines,
        discount: updatedLine?.discount,
        discountType: updatedLine?.discountType,
      };
    }
    let oldLineData = undefined;
    if (isPoFile) {
      oldLineData = fetchPoFileResponse?.data?.lines?.find(
        (line) => line?.productVariantId === updatedLine?.productVariantId
      );
    } else {
      oldLineData = fetchOrderResponse?.data?.lines?.find(
        (line) => line?.productVariant?.id === updatedLine?.productVariantId
      );
    }
    if (oldLineData) {
      let oldVal = oldLineData?.quantity;
      if (oldVal && oldVal !== updatedLine?.newQty) {
        lines = {
          ...lines,
          ...(oldVal < updatedLine?.newQty
            ? { operator: 'add' }
            : { operator: 'minus' }),
        };
      }
    }
    if (type === 'price' || type === 'discount' || type === 'quantity') {
      editOrder({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: {
          customerId: customerId || '',
          lines: [lines],
          orderId: updatedLine?.orderId?.toString(),
        },
      });
    } else {
      replaceOrderLine({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: {
          customerId: customerId || '',
          lines: [lines],
          orderId: updatedLine?.orderId?.toString(),
        },
      });
    }
  };

  const editOrderInParentDrawer = (data: UpdateOrderRequest) => {
    setIsEditOrderLevelDiscountInProgress(true);
    editOrder(data);
  };

  const onDelete = () => {
    setShowWarningModal(true);
  };

  const onConfirmDelete = () => {
    const selectedLine = filteredData?.filter((line) => {
      return (
        line?.productVariantId === editLineId ||
        line?.poFileLineId === editLineId
      );
    })?.[0];

    editOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: {
        customerId: customerId || '',
        lines: [
          {
            quantity: 0,
            productVariantId: selectedLine?.productVariantId,
            poFileLineId: selectedLine?.poFileLineId,
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
        poFileId: data?.poFileId,
      },
    });
  };

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
    dispatch(
      updateSelectedMessage({
        action: null,
        isLoading: false,
        envelope: undefined,
      })
    );
    setData(undefined);
    setEditLineId(-1);
    setSearchActive(false);
    setSearchKey('');
    setSelectedPoLineId('');

    onCloseOrderDetailsWindow && onCloseOrderDetailsWindow();
  };

  const getOrder = async () => {
    if (!isEditOrderLevelDiscountInProgress) {
      if (isPoFile) {
        await fetchPoFile({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
          body: {
            includeInvoice: true,
            includeTax: true,
            pofileId: String(orderId),
            sortBy: 'sequence',
            sortDirection: 'ASC',
          },
        });
      } else {
        fetchOrder({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
          orderId: Number(orderId),
          dispatchFilters: false,
          body: {
            includeInvoice: true,
            includeTax: true,
            includeCustomer: true,
            includePromotions: true,
            customerId,
          },
        });
      }
    }
  };

  useEffect(() => {
    if (open) getOrder();
    else setData(undefined);
  }, [orderId, open, isEditOrderLevelDiscountInProgress]);

  useEffect(() => {
    if (fetchOrderResponse?.isSuccess && fetchOrderResponse?.data) {
      if (_.isEmpty(fetchOrderResponse?.data)) {
        setData(undefined);
      } else {
        console.log('fetchOrderRes before : ', fetchOrderResponse?.data);
        const data = extractDataFromOrder(fetchOrderResponse?.data);
        console.log('fetchOrderRes after : ', data);
        setData(data);
      }
    }
  }, [fetchOrderResponse]);

  useEffect(() => {
    if (fetchPoFileResponse?.isSuccess && fetchPoFileResponse?.data) {
      if (_.isEmpty(fetchPoFileResponse?.data)) {
        setData(undefined);
      } else {
        console.log('fetchPoFileRes before : ', fetchOrderResponse?.data);
        const data = extractDataFromPO(fetchPoFileResponse?.data);
        console.log('fetchPoFileRes after : ', data);
        setData(data);
      }
    }
  }, [fetchPoFileResponse]);

  const getErrorMessages = (
    errors: {
      msg: string;
      productVariantId: number;
    }[]
  ) => {
    if (Array.isArray(errors)) {
      errors?.forEach((error) => {
        dispatch(
          showToast({
            message: error?.msg,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
      });
    }
  };

  useEffect(() => {
    console.log(
      '1  ======================================>',
      editOrderResponse,
      isEditOrderLevelDiscountInProgress
    );

    if (editOrderResponse?.isSuccess && !isEditOrderLevelDiscountInProgress) {
      console.log(
        '2  ==================================>',
        editOrderResponse,
        isEditOrderLevelDiscountInProgress
      );

      const formattedEditResponse = extractDataFromOrder(
        editOrderResponse?.data?.order
      );

      getOrder();
      const updatedLine = formattedEditResponse?.lines?.[0];

      if (updatedLine && formattedEditResponse?.lines?.length === 1) {
        if (
          filteredData?.find(
            (line) =>
              line?.poFileLineId === editLineId ||
              line?.productVariantId === editLineId
          )
        ) {
          // Update case
          setData({
            ...formattedEditResponse,
            lines: [
              ...filteredData?.map((line) => {
                if (
                  line?.poFileLineId === editLineId ||
                  line?.productVariantId === editLineId
                ) {
                  return {
                    ...updatedLine,
                  };
                }
                return line;
              }),
            ],
          });
        } else {
          // Add new case
          setData({
            ...formattedEditResponse,
            lines: [
              ...filteredData,
              {
                ...updatedLine,
              },
            ],
          });
        }
      } else {
        // Delete case
        setData((prevState) => {
          return {
            ...prevState,
            lines:
              filteredData?.filter(
                (line) =>
                  !(
                    line?.productVariantId === editLineId ||
                    line?.poFileLineId === editLineId
                  )
              ) || [],
          };
        });
      }
      setEditLineId(-1);
      setShowWarningModal(false);
    } else if (!isEmpty(editOrderResponse?.data?.errors)) {
      getErrorMessages(editOrderResponse?.data?.errors);
    } else if (
      isEditOrderLevelDiscountInProgress &&
      editOrderResponse?.isSuccess
    ) {
      setIsEditOrderLevelDiscountInProgress(false);
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (replaceOrderLineResponse?.isSuccess) {
      const newResponse = extractDataFromOrder(
        replaceOrderLineResponse?.data?.order,
        replaceOrderLineResponse?.data?.orderLines
      );

      const updatedLines = updateReplacedLine(
        [...filteredData],
        newResponse?.lines,
        selectedPoLineId
      );

      setData({
        ...newResponse,
        lines: [...updatedLines],
      });
    }
  }, [replaceOrderLineResponse]);

  useEffect(() => {
    if (
      fetchOrderResponse?.isSuccess ||
      fetchPoFileResponse?.isSuccess ||
      fetchOrderResponse?.isError ||
      fetchPoFileResponse?.isError
    ) {
      setIsInitialLoading(false);
    }
  }, [fetchOrderResponse, fetchPoFileResponse]);

  const isCustomerPermittedToCreateOrder = useGetIsUserPermitted([
    'order_write',
  ]);
  const isCFAPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);

  const isUserAllowedToUpdatePrice = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);

  const allowEdit = useMemo(() => {
    if (
      ['distributor', 'sales'].includes(loggedInUser) &&
      data?.status === OrderStatusEnum.ADDING_ITEMS
    ) {
      return isUserAllowedToUpdatePrice;
    }
    if (
      !['distributor', 'sales'].includes(loggedInUser) &&
      [OrderStatusEnum.ADDING_ITEMS, 'Submitted'].includes(data?.status)
    ) {
      return isUserAllowedToUpdatePrice;
    }
    return false;
  }, [
    loggedInUser,
    data?.status,
    isCustomerPermittedToCreateOrder,
    isCFAPermittedToCreateOrder,
  ]);

  const isLoading = useMemo(() => {
    return fetchOrderResponse?.isLoading || fetchPoFileResponse?.isLoading;
  }, [fetchOrderResponse, fetchPoFileResponse]);

  const saveLoading = useMemo(() => {
    setIsInitialLoading(false);
    return editOrderResponse?.isLoading || replaceOrderLineResponse?.isLoading;
  }, [editOrderResponse, replaceOrderLineResponse]);

  useEffect(() => {
    if (data?.lines?.length !== 0) {
      setFilteredData(data?.lines || []);
    }
  }, [data]);

  useEffect(() => {
    const drawerKeyboardHandler = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        event.preventDefault();
        if (showWarningModal) {
          setShowWarningModal(false);
        } else if (showKeyboardShortcuts) {
          setShowKeyboardShortcuts(false);
        } else if (searchActive) {
          setSearchKey('');
          setSearchActive(false);
        } else {
          onCloseActionDrawer();
        }
      }
    };
    document.addEventListener('keydown', drawerKeyboardHandler);
    return () => {
      document.removeEventListener('keydown', drawerKeyboardHandler);
    };
  }, [open, showWarningModal, showKeyboardShortcuts, searchActive, searchKey]);

  const drawerComponent = (mainComponent) => {
    return (
      <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
        {mainComponent}
      </DrawerWrapper>
    );
  };

  const windowComponent = (mainComponent) => {
    return mainComponent;
  };

  const mainComponent = (
    <>
      <main className="order-container">
        {actionDrawer?.onClickNavigation && (
          <ChatDetailsHeader
            goBack={() => {
              actionDrawer?.onClickNavigation &&
                actionDrawer?.onClickNavigation();
            }}
            isBackShow={true}
            headerText={'Order Details'}
            showClose={true}
            onClose={onCloseActionDrawer}
          />
        )}
        <DetailsHeader
          data={data}
          onClose={onCloseActionDrawer}
          onOpenKeyboardInfo={() => setShowKeyboardShortcuts(true)}
          hideCloseIcon={
            hideCloseIcon || !_.isUndefined(actionDrawer?.onClickNavigation)
          }
        />
        <SummarySection data={data} />
        {isLoading && isInitialLoading ? (
          <TableSkeleton columnCount={3} />
        ) : fetchOrderResponse?.isError || fetchPoFileResponse?.isError ? (
          <span
            className="comms-font-size-medium"
            style={{ ...theme.fontConfig.regular, padding: 16 }}
          >
            Something went wrong!
          </span>
        ) : (
          <OrderDetails
            data={data}
            customerId={customerId}
            allowEdit={allowEdit}
            isPO={isPoFile}
            editLineId={editLineId}
            setEditLineId={setEditLineId}
            onSave={onSaveChanges}
            onDelete={onDelete}
            onAddNewProduct={onAddNewProduct}
            onIncrementDecrement={onIncrementDecrement}
            saveLoading={saveLoading}
            onReplace={onReplace}
            filteredData={filteredData}
            setFilteredData={setFilteredData}
            searchActive={searchActive}
            setSearchActive={setSearchActive}
            searchKey={searchKey}
            setSearchKey={setSearchKey}
            getOrder={getOrder}
            orderId={orderId}
            onCloseActionDrawer={onCloseActionDrawer}
            notifyToBuyerFlag={
              data?.notifyToBuyer ||
              editOrderResponse?.data?.order?.notifyToBuyer
            }
            selectedPoLineId={selectedPoLineId}
            setSelectedPoLineId={setSelectedPoLineId}
            isZoAIScreen={isZoAIScreen}
            onOrderAccept={onOrderAccept}
            editOrderInParentDrawer={editOrderInParentDrawer}
          />
        )}
      </main>
      <WarningModal
        open={showWarningModal}
        onClose={() => setShowWarningModal(false)}
        content={'Are you sure, you want to delete this product?'}
        cancelButton={{
          text: editOrderResponse?.isLoading ? 'Please Wait...' : 'Remove',
          onPress: onConfirmDelete,
        }}
        primaryButton={{
          text: 'Cancel',
          onPress: () => {
            setShowWarningModal(false);
          },
        }}
        heading={''}
      />
      <OrderEditKeyboardShortcutInfo
        onClickClose={() => setShowKeyboardShortcuts(false)}
        showKeyboardShortcuts={showKeyboardShortcuts}
      />
    </>
  );

  if (isWindowComponent) {
    return windowComponent(mainComponent);
  }
  return drawerComponent(mainComponent);
};

const extractDataFromOrder = (
  data: CreateOrderResponse,
  updateResponseOrderLines?: OrderLine[]
): OrderData => {
  if (_.isUndefined(data)) return undefined;
  const {
    skucount,
    discount,
    orderDiscount,
    totalWithTax,
    invoiceSummary,
    createdAt,
    lines,
    id: orderId,
    poFile,
    status,
    refOrderNumber,
    taxAmount,
    customerName,
    customerId,
    total,
    notifyToBuyer,
    fullFillmentLocationId,
    userType,
    notes,
    shippingAddress,
  } = data || {};
  const orderlines: OrderDataLine[] = lines?.map((line) => {
    const {
      productVariant,
      minOrderQty,
      quantity,
      unitPrice,
      linePriceWithTax,
      id: orderLineId,
      poFileLineId,
      discountedUnitPrice,
      discountedLinePriceWithTax,
      promotionIds,
      packSize,
      promotionNames,
      uploadedProductName,
      uploadedQty,
      lineDiscount,
      assets,
    } = line || {};
    return {
      sequence: line?.sequence,
      skuCode: productVariant?.sku || '-',
      title: productVariant?.translations?.[0]?.name || '-',
      moq: minOrderQty,
      quantity,
      price: Number(unitPrice),
      newPrice: Number(discountedUnitPrice),
      total: Number(linePriceWithTax),
      orderId,
      orderLineId,
      poFileLineId: poFileLineId || updateResponseOrderLines?.[0]?.poFileLineId,
      newQty: quantity,
      productVariantId: productVariant?.id,
      deleted: false,
      isEdited: false,
      segments: productVariant?.segments ?? [],
      discountedPrice: Number(discountedUnitPrice),
      discountedTotal: Number(discountedLinePriceWithTax),
      promotionIds: promotionIds,
      packSize,
      promotionNames,
      uploadedProductName,
      uploadedQuantity: uploadedQty,
      lineDiscount,
      assets,
      facetValues: productVariant?.facetValues || [],
    };
  });

  return {
    skuCount: skucount?.toString(),
    discount: Number(discount),
    orderDiscount: orderDiscount,
    totalWithTax: Number(totalWithTax),
    invoiceNumber: '-',
    invoiceValue: Number(invoiceSummary?.totalAmount),
    createdDate: createdAt,
    lines: orderlines,
    importSource: poFile?.importSource,
    poFileId: poFile?.id,
    status:
      status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER ? 'Submitted' : status,
    orderNumber: refOrderNumber,
    tax: Number(taxAmount),
    customerId,
    customerName,
    total: Number(total),
    notifyToBuyer,
    cfaId: fullFillmentLocationId,
    userType,
    shippingAddress,
    notes,
  };
};

const extractDataFromPO = (data: PoOrderDetailsResponse): OrderData => {
  if (_.isUndefined(data)) return undefined;
  const {
    skuCount,
    discount,
    totalWithTax,
    invoiceSummary,
    uploadedDate,
    lines,
    importSource,
    pofileId,
    orderState,
    refOrderNumber,
    tax,
    customerId,
    orderedBy,
    total,
    notifyToBuyer,
    userType,
    orderDiscount,
    notes,
    shippingAddress,
  } = data || {};
  const polines: OrderDataLine[] = lines?.map((line) => {
    const {
      productVariant,
      MOQ,
      unitPrice,
      quantity,
      linePriceWithTax,
      orderId,
      orderLineId,
      poFileLineId,
      distributorProductName,
      uploadedQty,
      discountedUnitPrice,
      discountedLinePriceWithTax,
      promotionIds,
      packSize,
      promotionNames,
      lineDiscount,
      cfaId,
      assets,
    } = line || {};
    return {
      sequence: line?.sequence,
      skuCode: productVariant?.sku || '-',
      title: productVariant?.translations?.[0]?.name || '',
      moq: MOQ || productVariant?.MOQ || 1,
      price: Number(unitPrice),
      newPrice: Number(discountedUnitPrice),
      quantity,
      total: Number(linePriceWithTax),
      orderId,
      orderLineId,
      poFileLineId,
      promotionNames,
      newQty: quantity,
      productVariantId: productVariant?.productVariantId,
      deleted: false,
      isEdited: false,
      uploadedProductName: distributorProductName,
      uploadedQty,
      segments: productVariant?.segments ?? [],
      discountedPrice: Number(discountedUnitPrice),
      discountedTotal: Number(discountedLinePriceWithTax),
      promotionIds: promotionIds,
      packSize,
      uploadedQuantity: uploadedQty,
      lineDiscount,
      cfaId,
      assets,
      facetValues: productVariant?.facetValues || [],
    };
  });

  return {
    skuCount: skuCount,
    discount: Number(discount),
    totalWithTax: Number(totalWithTax),
    invoiceNumber: '-',
    invoiceValue: Number(invoiceSummary?.totalAmount),
    createdDate: uploadedDate,
    lines: polines,
    orderDiscount: orderDiscount,
    importSource,
    poFileId: pofileId,
    status:
      orderState === OrderStatusEnum.SUBMITTED_BY_CUSTOMER
        ? 'Submitted'
        : orderState,
    orderNumber: refOrderNumber,
    tax: Number(tax),
    customerId,
    customerName: orderedBy,
    total: Number(total),
    notifyToBuyer: notifyToBuyer,
    cfaId: lines[0]?.cfaId,
    userType,
    shippingAddress,
    notes,
  };
};

const updateReplacedLine = (
  oldArray: OrderDataLine[],
  updatedArray: OrderDataLine[],
  selectedPoLineId: string
) => {
  return oldArray?.map((oldLine) => {
    if (
      oldLine?.poFileLineId === selectedPoLineId &&
      oldLine?.poFileLineId === updatedArray?.[0]?.poFileLineId
    ) {
      return updatedArray?.[0];
    }
    return oldLine;
  });
};
