import { useEffect, useMemo, useState } from 'react';
import {
  useGetTrackPODetailsMutation,
  useUpdateDiscountAndPriceOrderMutation,
  useEditOrderMutation,
  useCancelOrderMutation,
  useUpdatePOStatusMutation,
  PoOrderDetailsResponse,
  POLine,
  LineDiscount,
  dispatch,
  getWorkspaceId,
  useAppSelector,
  useCheckoutOrdersMutation,
  updateProductLineItems,
  OrderDataLine,
  updateExtraDetails,
  ProductCardVariant,
  updateOrderStatus,
  useNotifyToBuyerMutation,
  UOM,
  getOrderPricelist,
  showToast,
  ErrorVariants,
  updateOrderDetailsData,
} from '@zonofi/zono-money-store';
import {
  OrderDiscountLevel,
  OrderProductUpdateType,
  SortDirection,
  DiscountType,
  SELLER_WEBAPP_ROUTES,
  OrderProductActionType,
} from '../../constants';
import { processBasicApiResponse, processOrderPatchResponse } from '../helper';
import { toMinorCurrency } from '@zonofi/common/functions/format-amount';
import { useCustomNavigate } from '../../helper';
import { useOrderNote } from '../order-note';

export const useOrderDetailsApi = ({
  orderId,
  setOpenReplaceProductDrawer,
}: {
  orderId: string | number | undefined;
  setOpenReplaceProductDrawer?: (val: boolean) => void;
}) => {
  const { onBack } = useCustomNavigate();
  const [lineActionType, setLineActionType] =
    useState<OrderProductActionType>();
  const [poDetailsData, setPoDetailsData] = useState<PoOrderDetailsResponse>();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [fetchPODetailsApi, pODetailsApiResponse] =
    useGetTrackPODetailsMutation();
  const [updatePriceAndDiscountApi, updatePriceAndDiscountResponse] =
    useUpdateDiscountAndPriceOrderMutation();
  const [editRemoveOrderApi, editRemoveOrderResponse] = useEditOrderMutation();
  const [addDiscountApi, addDiscountApiResponse] = useEditOrderMutation();
  const [cancelOrderApi, cancelOrderRes] = useCancelOrderMutation();
  const [approvePoApi, approvePoResponse] = useUpdatePOStatusMutation();
  const [checkoutApi, checkoutApiResponse] = useCheckoutOrdersMutation();
  const [notifyBuyerApi, notifyBuyerApiResponse] = useNotifyToBuyerMutation();
  const selectedPricelist = useAppSelector(getOrderPricelist);
  const { orderNoteFromEditor: orderNote } = useOrderNote();

  const PODetailsApiCall = () => {
    fetchPODetailsApi({
      workspaceId: sellerWorkspaceId,
      body: {
        pofileId: orderId as string,
        includeInvoice: true,
        includePromotion: true,
        includeTax: true,
        sortBy: 'sequence',
        sortDirection: SortDirection.ASCENDING,
        includePromotionData: true,
      },
      orderId: (orderId as string) ?? undefined,
    });
  };
  useEffect(() => {
    if (orderId) {
      PODetailsApiCall();
    }
  }, [orderId]);

  useEffect(() => {
    if (pODetailsApiResponse.isSuccess && pODetailsApiResponse.data) {
      setPoDetailsData(pODetailsApiResponse.data);

      const { lines, orderState } = pODetailsApiResponse.data;
      dispatch(updateOrderStatus(orderState as string));

      if (lines?.length > 0) {
        const lineItems = lines.map((item) => ({
          productVariantId: item.productVariantId,
          productMOQ: item.MOQ,
          quantity: item.quantity as number,
        }));

        dispatch(updateProductLineItems(lineItems));
      }
      dispatch(
        updateOrderDetailsData({
          data: {
            poNumber: pODetailsApiResponse?.data?.poNumber || '',
            termsAndConditions: pODetailsApiResponse?.data?.deliveryTerms || '',
            address:
              pODetailsApiResponse?.data?.shippingAddress?.streetLine1 || '',
            location:
              pODetailsApiResponse?.data?.shippingAddress?.latitude ||
              pODetailsApiResponse?.data?.shippingAddress?.longitude
                ? `${pODetailsApiResponse?.data?.shippingAddress?.latitude || '-'}, ${
                    pODetailsApiResponse?.data?.shippingAddress?.longitude ||
                    '-'
                  }`
                : '',
            ...(pODetailsApiResponse?.data?.notes ?? {}),
          },
          includePaymentLink:
            pODetailsApiResponse?.data?.includePaymentLink || false,
        })
      );
    }
  }, [pODetailsApiResponse]);

  const currentOrderId = useMemo(() => {
    const { lines = [] } = poDetailsData || {};
    const mappedLines = lines.filter(
      ({ orderId }) => orderId !== undefined && orderId !== null
    );
    return mappedLines?.[0]?.orderId?.toString() || '';
  }, [poDetailsData]);

  const handleUpdate = (item: POLine, type: OrderProductUpdateType) => {
    const updateOrder =
      type === OrderProductUpdateType.QUANTITY
        ? editRemoveOrderApi
        : updatePriceAndDiscountApi;

    updateOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: poDetailsData?.customerId ?? '',
        lines: [
          type === OrderProductUpdateType.QUANTITY
            ? {
                quantity: Number(item?.newQnty),
                productVariantId: item?.productVariantId,
                discount: Number(item?.lineDiscount?.discount),
                discountType: item?.lineDiscount?.discountType,
              }
            : {
                quantity: Number(item?.quantity),
                productVariantId: item?.productVariantId,
                unitPrice: toMinorCurrency(item?.newPrice ?? 0),
              },
        ],
        orderId: item.orderId ? item.orderId.toString() : currentOrderId,
        poFileId: poDetailsData?.pofileId,
        priceListId: selectedPricelist?.pricelistId,
      },
    });
  };

  const onRemovePress = (item: POLine) => {
    setLineActionType(OrderProductActionType.REMOVE);
    editRemoveOrderApi({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: poDetailsData?.customerId ?? '',
        lines: [
          {
            quantity: 0,
            productVariantId: item?.productVariantId,
            poFileLineId: item?.poFileLineId,
          },
        ],
        orderId: currentOrderId,
        poFileId: poDetailsData?.pofileId,
      },
    });
  };

  const onNotifyBuyer = () => {
    notifyBuyerApi({
      sellerWorkspaceId,
      poFileId: String(poDetailsData?.pofileId),
      customerId: String(poDetailsData?.customerId),
    });
  };

  const onCancelOrder = () => {
    cancelOrderApi({
      workspaceId: sellerWorkspaceId,
      sellerWorkspaceId,
      orderId: Number(currentOrderId),
      customerId: String(poDetailsData?.customerId),
    });
  };

  const onAcceptOrder = () => {
    approvePoApi({
      sellerWorkspaceId,
      customerId: String(poDetailsData?.customerId),
      poFileId: String(poDetailsData?.pofileId),
      status: 'Approved',
    });
  };

  const onLineDiscountRemove = (
    item: LineDiscount,
    quantity: number,
    productVariantId: number
  ) => {
    updatePriceAndDiscountApi({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: poDetailsData?.customerId ?? '',
        lines: [
          {
            discount: 0,
            discountType: item?.discountType,
            quantity,
            productVariantId,
          },
        ],
        orderId: currentOrderId,
      },
    });
  };

  const onPlaceOrder = () => {
    checkoutApi({
      sellerWorkspaceId: sellerWorkspaceId,
      customerId: String(poDetailsData?.customerId),
      poFileIds: [String(poDetailsData?.pofileId)],
    });
  };

  const onApplyDiscount = (
    line: OrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => {
    const customerId = poDetailsData?.customerId ?? '';
    const { quantity, productVariantId } = line;
    const linePayload = { quantity, productVariantId };

    const body =
      orderDiscountType === 'item'
        ? {
            customerId,
            orderId: currentOrderId,
            lines: [
              {
                ...linePayload,
                discount,
                discountType,
              },
            ],
          }
        : {
            customerId,
            orderId: currentOrderId,
            discount,
            discountType,
            lines: [linePayload],
          };

    addDiscountApi({
      workspaceId: sellerWorkspaceId,
      body,
    });
  };

  useEffect(() => {
    processOrderPatchResponse(updatePriceAndDiscountResponse, () => {
      PODetailsApiCall();
    });
  }, [updatePriceAndDiscountResponse]);

  useEffect(() => {
    processOrderPatchResponse(editRemoveOrderResponse, () => {
      PODetailsApiCall();
      if (lineActionType === OrderProductActionType.REMOVE) {
        const updatedItems = editRemoveOrderResponse.data?.orderLines?.map(
          (line) => ({
            productVariantId: line.productVariantId as number,
            productMOQ: line.minOrderQty as number,
            quantity: line.quantity as number,
          })
        );
        if (updatedItems) {
          dispatch(updateProductLineItems(updatedItems));
        }
      }
    });
  }, [editRemoveOrderResponse]);

  const goBack = () => {
    onBack(SELLER_WEBAPP_ROUTES.ORDERS_LIST);
  };

  useEffect(() => {
    processBasicApiResponse(
      cancelOrderRes,
      goBack,
      'Order Cancelled Successfully',
      'Order Cancellation Failed'
    );
  }, [cancelOrderRes]);

  useEffect(() => {
    processBasicApiResponse(
      approvePoResponse,
      goBack,
      'Order Acknowledged Successfully',
      'Order Acknowledging Failed'
    );
  }, [approvePoResponse]);

  useEffect(() => {
    processBasicApiResponse(
      checkoutApiResponse,
      goBack,
      'Order Placed Successfully',
      'Order Placing Failed'
    );
  }, [checkoutApiResponse]);

  useEffect(() => {
    processOrderPatchResponse(
      addDiscountApiResponse,
      () => PODetailsApiCall(),
      'Discount Applied Successfully'
    );
  }, [addDiscountApiResponse]);

  const onReplacePress = (lineItem: POLine, type: ProductCardVariant) => {
    dispatch(
      updateExtraDetails({
        customerName: poDetailsData?.customerFirmName ?? 'N/A',
        orderRefCode: poDetailsData?.refOrderNumber ?? 'N/A',
        customerId: poDetailsData?.customerId ?? '',
        productVariantId: lineItem?.productVariantId,
        variantType: type,
        poFileId: poDetailsData?.pofileId,
        poFileLineId: lineItem?.poFileLineId,
        orderLineId: lineItem?.orderLineId,
        orderId: lineItem?.orderId?.toString(),
      })
    );
    setOpenReplaceProductDrawer?.(true);
  };

  const buildNotesPayload = (
    orderNote: {
      properties?: Record<string, unknown>;
    },
    values: Record<string, string>
  ) => {
    if (!orderNote?.properties) return undefined;
    const notes: Record<string, string> = {};
    Object.keys(orderNote.properties).forEach((key) => {
      notes[key] = values[key] ?? '';
    });

    return notes;
  };

  const onSaveDetails = (
    values: Record<string, string>,
    includePaymentLink: boolean
  ) => {
    const lines = poDetailsData?.lines?.map((line) => ({
      orderId: line?.orderId,
      productVariantId: line?.productVariantId,
      quantity: line?.MOQ || 1,
      unitPrice: Number(line?.unitPrice),
      customerId: poDetailsData?.customerId ?? '',
    }));

    const notes = buildNotesPayload(orderNote, values);
    const [lat, lng] = values?.location.split(',');
    const payload = {
      workspaceId: sellerWorkspaceId!,
      body: {
        customerId: poDetailsData?.customerId ?? '',
        lines: lines,
        orderId: currentOrderId,
        deliveryTerms: values?.termsAndConditions || '',
        includePaymentLink,
        poNumber: values?.poNumber || '',
        shippingAddress: {
          latitude: lat ? Number(lat?.trim()) : null,
          longitude: lng ? Number(lng?.trim()) : null,
          streetLine1: values?.address || '',
        },
        ...(orderNote?.properties ? { notes } : {}),
      },
    };

    editRemoveOrderApi(payload)
      .unwrap()
      .then(() => {
        dispatch(
          showToast({
            message: 'Order Details Updated Successfully',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'success',
          })
        );
      });
  };

  return {
    poDetailsData,
    setPoDetailsData,
    handleUpdate,
    onRemovePress,
    onCancelOrder,
    onAcceptOrder,
    onLineDiscountRemove,
    cancelOrderRes,
    approvePoResponse,
    onPlaceOrder,
    checkoutApiResponse,
    currentOrderId,
    onApplyDiscount,
    onReplacePress,
    isLoading: pODetailsApiResponse?.isLoading || false,
    onNotifyBuyer,
    notifyBuyerApiResponse,
    triggerRefetch: PODetailsApiCall,
    onSaveDetails,
    savingDetailsLoader: editRemoveOrderResponse.isLoading,
  };
};
