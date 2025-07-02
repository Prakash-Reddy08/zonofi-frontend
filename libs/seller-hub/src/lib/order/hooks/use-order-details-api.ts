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
  getSellerWorkspaceId,
  useAppSelector,
  useGetConfigDetailsMutation,
  ConfigModule,
  updateCatalogConfig,
  useCheckoutOrdersMutation,
  updateProductLineItems,
  OrderDataLine,
} from '@zonofi/zono-money-store';
import {
  CatalogueView,
  OrderDiscountLevel,
  OrderProductActionType,
  OrderProductUpdateType,
  SortDirection,
  DiscountType,
} from '../../constants';
import { useNavigate } from 'react-router-dom';
import {
  patchOrderLines,
  patchRemovedOrderLines,
  processBasicApiResponse,
  processOrderPatchResponse,
} from '../helper';

export const useOrderDetailsApi = ({
  orderId,
}: {
  orderId: string | undefined;
}) => {
  const navigate = useNavigate();
  const [poDetailsData, setPoDetailsData] = useState<PoOrderDetailsResponse>();
  const [actionType, setActionType] = useState<OrderProductActionType>();
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const [getConfigAPI, getConfigAPIResponse] = useGetConfigDetailsMutation();
  const [fetchPODetailsApi, pODetailsApiResponse] =
    useGetTrackPODetailsMutation();
  const [updatePriceAndDiscountApi, updatePriceAndDiscountResponse] =
    useUpdateDiscountAndPriceOrderMutation();
  const [editRemoveOrderApi, editRemoveOrderResponse] = useEditOrderMutation();
  const [addDiscountApi, addDiscountApiResponse] = useEditOrderMutation();
  const [cancelOrderApi, cancelOrderRes] = useCancelOrderMutation();
  const [approvePoApi, approvePoResponse] = useUpdatePOStatusMutation();
  const [checkoutApi, checkoutApiResponse] = useCheckoutOrdersMutation();

  const currentOrderId = useMemo(() => {
    const { lines = [] } = poDetailsData || {};
    const mappedLines = lines.filter(({ orderId }) => orderId !== undefined);
    return mappedLines?.[0]?.orderId?.toString() || '';
  }, [poDetailsData]);

  useEffect(() => {
    if (getConfigAPIResponse?.isUninitialized) {
      getConfigAPI({
        workspaceId: String(sellerWorkspaceId),
        module: ConfigModule.CATALOGUE,
        rollback: false,
      });
    }
  }, [getConfigAPIResponse]);

  useEffect(() => {
    if (getConfigAPIResponse.isSuccess && getConfigAPIResponse.data) {
      dispatch(
        updateCatalogConfig(
          getConfigAPIResponse.data?.config.catalogueView ??
            CatalogueView.ListView
        )
      );
    }
  }, [getConfigAPIResponse]);

  useEffect(() => {
    if (orderId) {
      fetchPODetailsApi({
        workspaceId: sellerWorkspaceId,
        body: {
          pofileId: orderId,
          includeInvoice: true,
          includePromotion: true,
          includeTax: true,
          sortBy: 'sequence',
          sortDirection: SortDirection.ASCENDING,
          includePromotionData: true,
        },
      });
    }
  }, [orderId]);

  useEffect(() => {
    if (pODetailsApiResponse.isSuccess && pODetailsApiResponse.data) {
      setPoDetailsData(pODetailsApiResponse.data);

      const { lines } = pODetailsApiResponse.data;
      if (lines.length > 0) {
        const lineItems = lines.map((item) => ({
          productVariantId: item.productVariantId,
          productMOQ: item.MOQ,
          quantity: item.quantity as number,
        }));

        dispatch(updateProductLineItems(lineItems));
      }
    }
  }, [pODetailsApiResponse]);

  const handleUpdate = (item: POLine, type: OrderProductUpdateType) => {
    setActionType(OrderProductActionType.EDIT);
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
                unitPrice: item?.newPrice,
              },
        ],
        orderId: currentOrderId,
      },
    });
  };

  const onRemovePress = (item: POLine) => {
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
    setActionType(OrderProductActionType.REMOVE);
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
    addDiscountApi({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: poDetailsData?.customerId ?? '',
        lines: [
          {
            quantity: line?.quantity,
            productVariantId: line?.productVariantId,
            discount,
            discountType,
          },
        ],
        orderId: currentOrderId,
      },
    });
  };

  useEffect(() => {
    processOrderPatchResponse(updatePriceAndDiscountResponse, () => {
      patchOrderLines(
        updatePriceAndDiscountResponse.data,
        setPoDetailsData,
        actionType as OrderProductActionType
      );
    });
  }, [updatePriceAndDiscountResponse]);

  useEffect(() => {
    processOrderPatchResponse(editRemoveOrderResponse, () => {
      if (actionType === OrderProductActionType.EDIT) {
        patchOrderLines(
          editRemoveOrderResponse.data,
          setPoDetailsData,
          OrderProductActionType.EDIT
        );
      } else {
        patchRemovedOrderLines(editRemoveOrderResponse.data, setPoDetailsData);
      }
    });
  }, [editRemoveOrderResponse]);

  useEffect(() => {
    processBasicApiResponse(
      cancelOrderRes,
      () => navigate(-1),
      'Order Cancelled Successfully',
      'Order Cancellation Failed'
    );
  }, [cancelOrderRes]);

  useEffect(() => {
    processBasicApiResponse(
      approvePoResponse,
      () => navigate(-1),
      'Order Acknowledged Successfully',
      'Order Acknowledging Failed'
    );
  }, [approvePoResponse]);

  useEffect(() => {
    processBasicApiResponse(
      checkoutApiResponse,
      () => navigate(-1),
      'Order Placed Successfully',
      'Order Placing Failed'
    );
  }, [checkoutApiResponse]);

  useEffect(() => {
    processOrderPatchResponse(addDiscountApiResponse, () => {
      patchOrderLines(
        addDiscountApiResponse.data,
        setPoDetailsData,
        OrderProductActionType.EDIT
      );
    });
  }, [addDiscountApiResponse]);

  return {
    poDetailsData,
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
  };
};
