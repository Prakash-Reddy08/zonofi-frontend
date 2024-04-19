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
} from '@zonofi/seller-rtk-store';
import {
  OrderStatusEnum,
  TableSkeleton,
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import './view-order.scss';
import _ from 'lodash';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { ApproveFooter } from './approve-footer';
import { OrderData, OrderDataLine } from './interface';
import { DetailsHeader } from './details-header';
import { SummarySection } from './summary-section';
import { OrderDetails } from './order-details';
import { DrawerWrapper } from '../../drawer-wrapper';
import { OrderEditKeyboardShortcutInfo } from './order-edit-keyboard-shortcut-info';

export const ChatActionViewOrderDrawer: React.FC<{
  isWindowComponent?: boolean;
}> = ({ isWindowComponent }) => {
  const theme = useContext(ThemeContext).theme;
  const loggedInUser = useGetLoggedInUserType();

  const [data, setData] = useState<OrderData>();
  const [editLineId, setEditLineId] = useState<number | string>(-1);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [filteredData, setFilteredData] = useState<OrderDataLine[]>([]);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [searchActive, setSearchActive] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  // const [highlightBtn, setHighlightBtn] = useState(undefined);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { open, entityId: orderId, customerId } = actionDrawer;

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchOrder, fetchOrderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, fetchPoFileResponse] = useGetTrackPODetailsMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const [replaceOrderLine, replaceOrderLineResponse] = useEditOrderMutation();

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
          quantity: product?.minOrderQty?.toString(),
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
            quantity: selectedLine?.newQty?.toString(),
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
    isPriceUpdated?: boolean
  ) => {
    editOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      body: {
        customerId: customerId,
        lines: [
          isPriceUpdated
            ? {
                quantity: updatedLine?.newQty?.toString(),
                productVariantId: updatedLine?.productVariantId,
                unitPrice: updatedLine?.newPrice,
              }
            : {
                quantity: updatedLine?.newQty?.toString(),
                productVariantId: updatedLine?.productVariantId,
              },
        ],
        orderId: updatedLine?.orderId?.toString(),
      },
    });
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
        customerId: customerId,
        lines: [
          {
            quantity: '0',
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
    setData(undefined);
    setEditLineId(-1);
  };

  const getOrder = async () => {
    if (isPoFile) {
      await fetchPoFile({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: {
          includeInvoice: true,
          includeTax: true,
          pofileId: String(orderId),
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
  };

  const getUpdatedNonUpdatedAndNewObjects = (
    oldArray: OrderDataLine[],
    updatedArray: OrderDataLine[]
  ) => {
    const updatedObjects = updatedArray
      ?.filter((updatedObj) => {
        return oldArray?.some(
          (oldObj) => oldObj?.productVariantId === updatedObj?.productVariantId
        );
      })
      ?.map((updatedObj) => {
        const oldObj = oldArray?.find(
          (old) => old.productVariantId === updatedObj.productVariantId
        );
        return { ...updatedObj, moq: oldObj?.moq };
      });

    const newObjects = updatedArray?.filter((updatedObj) => {
      return !oldArray?.some(
        (oldObj) => oldObj?.productVariantId === updatedObj?.productVariantId
      );
    });

    let nonUpdatedObjects = oldArray?.filter((oldObj) => {
      return !updatedArray?.some(
        (updatedObj) =>
          updatedObj?.productVariantId === oldObj?.productVariantId
      );
    });

    // Delete line case
    if (updatedArray?.length === 0) {
      nonUpdatedObjects = nonUpdatedObjects?.filter((oldObj) => {
        return oldObj?.productVariantId !== editLineId;
      });
    }

    return [...updatedObjects, ...nonUpdatedObjects, ...newObjects]?.sort(
      (a, b) => {
        return a?.productVariantId - b?.productVariantId;
      }
    );
  };

  useEffect(() => {
    if (open) getOrder();
    else setData(undefined);
  }, [orderId, open]);

  useEffect(() => {
    if (fetchOrderResponse?.isSuccess && fetchOrderResponse?.data) {
      if (_.isEmpty(fetchOrderResponse?.data)) {
        setData(undefined);
      } else {
        const data = extractDataFromOrder(fetchOrderResponse?.data);
        setData(data);
      }
    }
  }, [fetchOrderResponse]);

  useEffect(() => {
    if (fetchPoFileResponse?.isSuccess && fetchPoFileResponse?.data) {
      if (_.isEmpty(fetchPoFileResponse?.data)) {
        setData(undefined);
      } else {
        const data = extractDataFromPO(fetchPoFileResponse?.data);
        setData(data);
      }
    }
  }, [fetchPoFileResponse]);

  useEffect(() => {
    if (editOrderResponse?.isSuccess) {
      let result: OrderDataLine[] = [...filteredData];
      if (editOrderResponse?.data?.deletedPoLines?.length > 0) {
        result = result?.filter(
          (x) =>
            !editOrderResponse?.data?.deletedPoLines?.includes(x.poFileLineId)
        );
      }
      const newResponse = extractDataFromOrder(editOrderResponse?.data?.order);
      result = getUpdatedNonUpdatedAndNewObjects(
        result,
        newResponse?.lines || []
      );
      setData({
        ...data,
        ...(newResponse || {}),
        lines: [...result],
      });
      setEditLineId(-1);
      setShowWarningModal(false);
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (replaceOrderLineResponse?.isSuccess) {
      const newResponse = extractDataFromOrder(
        replaceOrderLineResponse?.data?.order
      );
      const updatedLine = {
        ...newResponse?.lines?.[0],
        ...replaceOrderLineResponse?.data?.orderLines?.[0],
      };
      if (!_.isEmpty(updatedLine)) {
        setData((prevState) => {
          return {
            ...prevState,
            ...newResponse,
            lines: prevState?.lines?.map((line) => {
              if (line?.poFileLineId === updatedLine?.poFileLineId) {
                return {
                  sequence: line?.sequence,
                  skuCode: updatedLine?.productVariant?.sku || '-',
                  title:
                    updatedLine?.productVariant?.translations?.[0]?.name || '',
                  moq: updatedLine?.minOrderQty || 1,
                  price: Number(
                    updatedLine?.unitPrice || updatedLine?.productVariant?.price
                  ),
                  newPrice: Number(
                    updatedLine?.unitPrice || updatedLine?.productVariant?.price
                  ),
                  quantity: updatedLine?.quantity,
                  total: Number(updatedLine?.linePriceWithTax),
                  orderId: Number(updatedLine?.orderId),
                  orderLineId: updatedLine?.id,
                  poFileLineId: updatedLine?.poFileLineId,
                  newQty: updatedLine?.quantity,
                  productVariantId: updatedLine?.productVariant?.id,
                  deleted: false,
                  isEdited: false,
                  uploadedProductName: updatedLine?.uploadedProductName,
                  uploadedQty: updatedLine?.uploadedQty,
                  discountedPrice: Number(updatedLine?.discountedUnitPrice),
                  discountedTotal: Number(
                    updatedLine?.discountedLinePriceWithTax
                  ),
                  promotionIds: updatedLine?.promotionIds,
                  promotionNames: updatedLine?.promotionNames,
                  packSize: line?.packSize,
                };
              }
              return line;
            }),
          };
        });
        setEditLineId(-1);
      }
    }
  }, [replaceOrderLineResponse]);

  const isCustomerPermittedToCreateOrder = useGetIsUserPermitted([
    'order_write',
  ]);
  const isCFAPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);

  const allowEdit = useMemo(() => {
    if (
      ['distributor', 'sales'].includes(loggedInUser) &&
      data?.status === OrderStatusEnum.ADDING_ITEMS
    ) {
      return isCustomerPermittedToCreateOrder;
    }
    if (
      !['distributor', 'sales'].includes(loggedInUser) &&
      [OrderStatusEnum.ADDING_ITEMS, 'Submitted'].includes(data?.status)
    ) {
      return isCFAPermittedToCreateOrder;
    }
    return false;
  }, [
    loggedInUser,
    data?.status,
    isCustomerPermittedToCreateOrder,
    isCFAPermittedToCreateOrder,
  ]);

  const shouldApproveBeRendered = useMemo(() => {
    if (
      !['distributor', 'sales'].includes(loggedInUser) &&
      ['Submitted', 'AddingItems'].includes(data?.status)
    ) {
      return isCFAPermittedToCreateOrder && editLineId === -1;
    }
    return false;
  }, [loggedInUser, data?.status, isCFAPermittedToCreateOrder, editLineId]);

  const isLoading = useMemo(() => {
    return fetchOrderResponse?.isLoading || fetchPoFileResponse?.isLoading;
  }, [fetchOrderResponse, fetchPoFileResponse]);

  const saveLoading = useMemo(() => {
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
        <DetailsHeader
          data={data}
          onClose={onCloseActionDrawer}
          onOpenKeyboardInfo={() => setShowKeyboardShortcuts(true)}
        />
        <SummarySection data={data} />
        {isLoading ? (
          <TableSkeleton columnCount={3} />
        ) : fetchOrderResponse?.isError ? (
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
            orderId={orderId}
            onCloseActionDrawer={onCloseActionDrawer}
            notifyToBuyerFlag={
              data?.notifyToBuyer ||
              editOrderResponse?.data?.order?.notifyToBuyer
            }
          />
        )}
        {/* {shouldApproveBeRendered && (
          <ApproveFooter
            skuCount={Number(data?.skuCount || 0)}
            customerId={customerId}
            orderId={orderId}
            onClose={onCloseActionDrawer}
            notifyToBuyerFlag={
              data?.notifyToBuyer ||
              editOrderResponse?.data?.order?.notifyToBuyer
            }
            highlightBtn={highlightBtn}
          />
        )} */}
      </main>
      <WarningModal
        show={showWarningModal}
        onClickClose={() => setShowWarningModal(false)}
        description={'Are you sure, you want to delete this product?'}
        btnLeftText={editOrderResponse?.isLoading ? 'Please Wait...' : 'Remove'}
        btnLeftOnClick={onConfirmDelete}
        btnRightText={'Cancel'}
        btnRightOnClick={() => setShowWarningModal(false)}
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

const extractDataFromOrder = (data: CreateOrderResponse): OrderData => {
  if (_.isUndefined(data)) return undefined;
  const {
    skucount,
    discount,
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
  } = data || {};
  const orderlines: OrderDataLine[] = lines
    ?.map((line, index) => {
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
      } = line || {};
      return {
        sequence: index + 1,
        skuCode: productVariant?.sku || '-',
        title: productVariant?.translations?.[0]?.name || '-',
        moq: minOrderQty,
        quantity,
        price: Number(unitPrice),
        newPrice: Number(discountedUnitPrice),
        total: Number(linePriceWithTax),
        orderId,
        orderLineId,
        poFileLineId,
        newQty: quantity,
        productVariantId: productVariant?.id,
        deleted: false,
        isEdited: false,

        discountedPrice: Number(discountedUnitPrice),
        discountedTotal: Number(discountedLinePriceWithTax),
        promotionIds: promotionIds,
        packSize,
        promotionNames,
        uploadedProductName,
        uploadedQuantity: uploadedQty,
      };
    })
    ?.sort((a, b) => {
      return a?.sequence - b?.sequence;
    });

  return {
    skuCount: skucount?.toString(),
    discount: Number(discount),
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
  } = data || {};
  const polines: OrderDataLine[] = lines
    ?.map((line, index) => {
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
      } = line || {};
      return {
        sequence: index + 1,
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
        discountedPrice: Number(discountedUnitPrice),
        discountedTotal: Number(discountedLinePriceWithTax),
        promotionIds: promotionIds,
        packSize,
        uploadedQuantity: uploadedQty,
      };
    })
    ?.sort((a, b) => {
      return a?.sequence - b?.sequence;
    });

  return {
    skuCount: skuCount,
    discount: Number(discount),
    totalWithTax: Number(totalWithTax),
    invoiceNumber: '-',
    invoiceValue: Number(invoiceSummary?.totalAmount),
    createdDate: uploadedDate,
    lines: polines,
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
  };
};
