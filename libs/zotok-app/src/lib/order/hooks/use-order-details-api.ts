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
import { useNavigate } from 'react-router-dom';
import {
  handleApiResponse,
  patchOrderLines,
  patchRemovedOrderLines,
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
    handleApiResponse({
      response: updatePriceAndDiscountResponse,
      errorMessage: 'Something went wrong',
      onSuccess: (data) => {
        patchOrderLines(
          data,
          setPoDetailsData,
          actionType as OrderProductActionType
        );
      },
    });
  }, [updatePriceAndDiscountResponse]);

  useEffect(() => {
    handleApiResponse({
      response: editRemoveOrderResponse,
      errorMessage: 'Something went wrong',
      onSuccess: (data) => {
        if (actionType === OrderProductActionType.EDIT) {
          patchOrderLines(data, setPoDetailsData, OrderProductActionType.EDIT);
        } else {
          patchRemovedOrderLines(data, setPoDetailsData);
        }
      },
    });
  }, [editRemoveOrderResponse]);

  useEffect(() => {
    handleApiResponse({
      response: cancelOrderRes,
      successMessage: 'Order Cancelled',
      errorMessage: 'Order Cancellation Failed',
      navigate,
    });
  }, [cancelOrderRes]);

  useEffect(() => {
    handleApiResponse({
      response: approvePoResponse,
      successMessage: 'Order Acknowledged Successfully',
      errorMessage: 'Order Acknowledged Failed',
      navigate,
    });
  }, [approvePoResponse]);

  useEffect(() => {
    handleApiResponse({
      response: acceptOrderApiResponse,
      successMessage: 'Order Acknowledged Successfully',
      errorMessage: 'Order Acknowledged Failed',
      navigate,
    });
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
