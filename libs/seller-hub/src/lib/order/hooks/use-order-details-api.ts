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
import { isEmpty } from 'lodash';

export const useOrderDetailsApi = ({
  orderId,
  setOpenReplaceProductDrawer,
}: {
  orderId: string | number | undefined;
  setOpenReplaceProductDrawer?: (val: boolean) => void;
}) => {
  const { onBack, navigate } = useCustomNavigate();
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
      const incomingPoDetails = pODetailsApiResponse.data;

      setPoDetailsData((prevPoDetails) => {
        const prevLinesMap = new Map(
          prevPoDetails?.lines?.map((line) => [
            line.productVariant.productVariantId,
            line,
          ])
        );

        const updatedLines = incomingPoDetails.lines.map((line) => {
          const existingLine = prevLinesMap.get(
            line.productVariant.productVariantId
          );

          // ✅ If line already exists, keep its uomList & selectedUom
          if (existingLine) {
            return {
              ...line,
              uomList: existingLine.uomList,
              selectedUom: existingLine.selectedUom,
            };
          }

          // 🆕 New line → calculate uomList & selectedUom
          const base = line.productVariant.baseUOM;
          const additional = line.productVariant.additionalUOM;

          const uomList: UOM[] = [];

          if (base && !isEmpty(base)) {
            uomList.push({ uom: base, type: 'base', packSize: 1 });
          } else if (additional && !isEmpty(additional)) {
            uomList.push({
              uom: 'PCS',
              type: 'base',
              packSize: 1,
            });
          }

          if (additional && !isEmpty(additional)) {
            uomList.push({
              uom: additional,
              type: 'additional',
              packSize: line.productVariant.packSize,
            });
          }

          return {
            ...line,
            uomList,
            selectedUom: uomList[0],
          };
        });

        return {
          ...incomingPoDetails,
          lines: updatedLines,
        };
      });

      const { lines, orderState } = incomingPoDetails;
      dispatch(updateOrderStatus(orderState as string));

      if (lines?.length > 0) {
        const lineItems = lines.map((item) => ({
          productVariantId: item.productVariantId,
          productMOQ: item.MOQ,
          quantity: item.quantity as number,
        }));

        dispatch(updateProductLineItems(lineItems));
      }
    }
  }, [pODetailsApiResponse]);

  const currentOrderId = useMemo(() => {
    const { lines = [] } = poDetailsData || {};
    const mappedLines = lines.filter(({ orderId }) => orderId !== undefined);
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
        orderId: currentOrderId,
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
  };
};
