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
  showToast,
  ErrorVariants,
  getSellerWorkspaceId,
  useAppSelector,
  useAcceptOrderMutation,
  useGetConfigDetailsMutation,
  ConfigModule,
  updateCatalogConfig,
} from '@zonofi/zono-money-store';
import {
  CatalogueView,
  OrderProductActionType,
  OrderProductUpdateType,
  SortDirection,
} from '../../constants';
import { patchOrderLines, patchRemovedOrderLines } from '../../helper';
import { useNavigate } from 'react-router-dom';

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
  const [cancelOrderApi, cancelOrderRes] = useCancelOrderMutation();
  const [approvePoApi, approvePoResponse] = useUpdatePOStatusMutation();
  const [acceptOrderApi, acceptOrderApiResponse] = useAcceptOrderMutation();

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
    setActionType(OrderProductActionType.REMOVE);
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

  const onAcceptDraftOrder = () => {
    acceptOrderApi({
      workspaceId: sellerWorkspaceId,
      body: [
        {
          orderId: Number(currentOrderId),
          status: 'Approved',
        },
      ],
    });
  };

  useEffect(() => {
    if (
      updatePriceAndDiscountResponse.isSuccess &&
      updatePriceAndDiscountResponse.data.order
    ) {
      patchOrderLines(
        updatePriceAndDiscountResponse.data,
        setPoDetailsData,
        actionType as OrderProductActionType
      );
    } else if (
      updatePriceAndDiscountResponse.isSuccess &&
      updatePriceAndDiscountResponse.data.errors
    ) {
      dispatch(
        showToast({
          message:
            typeof updatePriceAndDiscountResponse.data.errors[0] === 'string'
              ? updatePriceAndDiscountResponse.data.errors[0]
              : updatePriceAndDiscountResponse.data.errors[0]?.msg ||
                'Something went wrong',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    } else if (updatePriceAndDiscountResponse.isError) {
      dispatch(
        showToast({
          message: 'Something went wrong',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [updatePriceAndDiscountResponse]);

  useEffect(() => {
    if (
      editRemoveOrderResponse.isSuccess &&
      editRemoveOrderResponse.data.order
    ) {
      if (actionType === OrderProductActionType.EDIT) {
        patchOrderLines(
          editRemoveOrderResponse.data,
          setPoDetailsData,
          OrderProductActionType.EDIT
        );
      } else {
        patchRemovedOrderLines(editRemoveOrderResponse.data, setPoDetailsData);
      }
    } else if (
      editRemoveOrderResponse.isSuccess &&
      editRemoveOrderResponse.data.errors.length > 0
    ) {
      dispatch(
        showToast({
          message:
            typeof editRemoveOrderResponse.data.errors[0] === 'string'
              ? editRemoveOrderResponse.data.errors[0]
              : editRemoveOrderResponse.data.errors[0]?.msg ||
                'Something went wrong',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    } else if (editRemoveOrderResponse.isError) {
      dispatch(
        showToast({
          message: 'Something went wrong',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [editRemoveOrderResponse]);

  useEffect(() => {
    if (cancelOrderRes.isSuccess) {
      navigate(-1);
      dispatch(
        showToast({
          message: 'Order Cancelled',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } else if (cancelOrderRes.isError) {
      dispatch(
        showToast({
          message: 'Order Cancellation Failed',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [cancelOrderRes]);

  useEffect(() => {
    if (approvePoResponse.isSuccess) {
      navigate(-1);
      dispatch(
        showToast({
          message: 'Order Acknowledged Successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } else if (approvePoResponse.isError) {
      dispatch(
        showToast({
          message: 'Order Acknowledged Failed',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [approvePoResponse]);

  useEffect(() => {
    if (acceptOrderApiResponse.isSuccess) {
      navigate(-1);
      dispatch(
        showToast({
          message: 'Order Acknowledged Successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } else if (acceptOrderApiResponse.isError) {
      dispatch(
        showToast({
          message: 'Order Acknowledged Failed',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [acceptOrderApiResponse]);

  return {
    poDetailsData,
    handleUpdate,
    onRemovePress,
    onCancelOrder,
    onAcceptOrder,
    onLineDiscountRemove,
    cancelOrderRes,
    approvePoResponse,
    onAcceptDraftOrder,
    acceptOrderApiResponse,
  };
};
