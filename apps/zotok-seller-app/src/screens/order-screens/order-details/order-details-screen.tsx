import React, { useEffect, useMemo, useState } from 'react';
import './order-details-screen.scss';
import {
  Header,
  ScreenWrapper,
  SVGS,
  View,
  Text,
  OrderStatusBadge,
  OrderInfoCard,
  SortDirection,
  ProductLineCard,
  OrderProductUpdateType,
  patchOrderLines,
  patchRemovedOrderLines,
  CommonButton,
  CatalogueView,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ConfigModule,
  dispatch,
  ErrorVariants,
  getSellerWorkspaceId,
  LineDiscount,
  POLine,
  PoOrderDetailsResponse,
  showToast,
  updateCatalogConfig,
  useAppSelector,
  useCancelOrderMutation,
  useEditOrderMutation,
  useGetConfigDetailsMutation,
  useGetTrackPODetailsMutation,
  useUpdateDiscountAndPriceOrderMutation,
  useUpdatePOStatusMutation,
} from '@zonofi/zono-money-store';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { isEmpty, isUndefined } from 'lodash';

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const [getConfigAPI, getConfigAPIResponse] = useGetConfigDetailsMutation();
  const [fetchPODetailsApi, pODetailsApiResponse] =
    useGetTrackPODetailsMutation();
  const [updatePriceAndDiscountApi, updatePriceAndDiscountResponse] =
    useUpdateDiscountAndPriceOrderMutation();
  const [updateEditOrderApi, updateEditOrderResponse] = useEditOrderMutation();
  const [removeOrderLineApi, removeOrderLineResponse] = useEditOrderMutation();
  const [cancelOrderApi, cancelOrderRes] = useCancelOrderMutation();
  const [approvePoApi, approvePoResponse] = useUpdatePOStatusMutation();

  const [poDetailsData, setPoDetailsData] = useState<PoOrderDetailsResponse>();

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

  const currentOrderId = useMemo(() => {
    const { lines = [] } = pODetailsApiResponse.data || {};
    const mappedLines = lines.filter(({ orderId }) => !isUndefined(orderId));
    return mappedLines?.[0]?.orderId?.toString() || '';
  }, [pODetailsApiResponse.data]);

  const orderRelatedInfo = useMemo(() => {
    if (!poDetailsData) return [];

    return [
      {
        id: 0,
        icon: SVGS.OrderIconGray,
        title: 'Order ID',
        value: `${poDetailsData.refOrderNumber ?? 'N/A'} • ${
          poDetailsData.skuCount ?? 0
        } SKU’s • ${getCalculatedAmount(poDetailsData.total ?? 0) ?? 'N/A'}`,
      },
      {
        id: 1,
        icon: SVGS.UserIconGray,
        title: 'Ordered By',
        value: poDetailsData.orderedBy || 'N/A',
      },
      ...(poDetailsData?.tags?.length > 0
        ? [
            {
              id: 2,
              icon: SVGS.TagIconGray,
              title: 'Tags',
              value: poDetailsData.tags,
            },
          ]
        : []),
    ];
  }, [poDetailsData]);

  const handleUpdate = (item: POLine, type: OrderProductUpdateType) => {
    const updateOrder =
      type === OrderProductUpdateType.QUANTITY
        ? updateEditOrderApi
        : updatePriceAndDiscountApi;

    updateOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: poDetailsData?.customerId ?? '',
        lines: [
          type === OrderProductUpdateType.PRICE
            ? {
                quantity: Number(item?.quantity),
                productVariantId: item?.productVariantId,
                unitPrice: item?.newPrice,
              }
            : {
                quantity: Number(item?.newQnty),
                productVariantId: item?.productVariantId,
                discount: Number(item?.lineDiscount?.discount),
                discountType: item?.lineDiscount?.discountType,
              },
        ],
        orderId: item?.orderId?.toString(),
      },
    });
  };

  const onRemovePress = (item: POLine) => {
    removeOrderLineApi({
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
        orderId: item?.orderId?.toString(),
        poFileId: poDetailsData?.pofileId,
      },
    });
  };

  useEffect(() => {
    if (
      updatePriceAndDiscountResponse.isSuccess &&
      updatePriceAndDiscountResponse.data.order
    ) {
      patchOrderLines(updatePriceAndDiscountResponse.data, setPoDetailsData);
    } else if (
      updatePriceAndDiscountResponse.isSuccess &&
      updatePriceAndDiscountResponse.data.errors
    ) {
      dispatch(
        showToast({
          message: updatePriceAndDiscountResponse.data?.errors[0]?.msg,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [updatePriceAndDiscountResponse]);

  useEffect(() => {
    if (
      updateEditOrderResponse.isSuccess &&
      updateEditOrderResponse.data.order
    ) {
      patchOrderLines(updateEditOrderResponse.data, setPoDetailsData);
    } else if (
      updateEditOrderResponse.isSuccess &&
      updateEditOrderResponse.data.errors
    ) {
      dispatch(
        showToast({
          message: updateEditOrderResponse.data?.errors[0]?.msg,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [updateEditOrderResponse]);

  useEffect(() => {
    if (
      removeOrderLineResponse.isSuccess &&
      removeOrderLineResponse.data.order
    ) {
      patchRemovedOrderLines(removeOrderLineResponse.data, setPoDetailsData);
    } else if (
      removeOrderLineResponse.isSuccess &&
      removeOrderLineResponse.data.errors
    ) {
      dispatch(
        showToast({
          message: removeOrderLineResponse.data.errors[0]?.msg,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [removeOrderLineResponse]);

  const onCancelOrder = () => {
    cancelOrderApi({
      workspaceId: sellerWorkspaceId,
      sellerWorkspaceId: sellerWorkspaceId,
      orderId: Number(currentOrderId),
      customerId: String(poDetailsData?.customerId),
    });
  };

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
    }
  }, [cancelOrderRes]);

  const onAcceptOrder = () => {
    approvePoApi({
      sellerWorkspaceId,
      customerId: String(poDetailsData?.customerId),
      poFileId: String(poDetailsData?.pofileId),
      status: 'Approved',
    });
  };

  useEffect(() => {
    if (approvePoResponse.isSuccess) {
      navigate(-1);
      dispatch(
        showToast({
          message: 'Order Approved Successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
  }, [approvePoResponse]);

  const onLineDiscountRemove = (item: LineDiscount) => {
    // updatePriceAndDiscountApi({
    //   workspaceId: sellerWorkspaceId,
    //   body: {
    //     customerId: poDetailsData?.customerId ?? '',
    //     lines: [
    //       {
    //         discount: 0,
    //         discountType: item?.discountType,
    //       },
    //     ],
    //     // orderId: item?.orderId?.toString(),
    //   },
    // });
  };

  return (
    <ScreenWrapper>
      <Header
        title="Order Details"
        onLeftPress={() => navigate(-1)}
        leftIcon={SVGS.BackArrow}
      />

      <View className="order-details-container">
        <View className="order-details-summary-card">
          {poDetailsData?.orderState && (
            <OrderStatusBadge status={poDetailsData?.orderState ?? ''} />
          )}
          <Text className="order-details-summary-card-heading font-semibold">
            {`Order from ${poDetailsData?.customerFirmName ?? 'N/A'}`}
          </Text>

          {orderRelatedInfo.map((item) => (
            <OrderInfoCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              value={item.value}
            />
          ))}
        </View>

        {!isEmpty(poDetailsData?.lines) && (
          <View className="order-details-product-card">
            <Text className="order-details-product-card-title font-semibold">
              {`${poDetailsData?.lines.length} Products`}
            </Text>

            <View className="order-details-products-wrapper">
              {poDetailsData?.lines.map((lineItem, index) => {
                return (
                  <ProductLineCard
                    key={`${lineItem.productVariantId}-${index}`}
                    lineItem={lineItem}
                    onRemovePress={onRemovePress}
                    handleUpdate={handleUpdate}
                    onLineDiscountRemove={onLineDiscountRemove}
                  />
                );
              })}
            </View>
          </View>
        )}
      </View>
      <View className="order-details-button-view">
        <CommonButton
          text="Cancel Order"
          buttonStyle="cancel-button-view"
          onPress={onCancelOrder}
          spinnerColor={'white'}
          spinnerStyle="cancel-button-view-spinner"
          loading={cancelOrderRes.isLoading}
          spinnerSize={20}
        />
        <CommonButton
          text="Accept Order"
          buttonStyle="accept-button-view"
          onPress={onAcceptOrder}
          icon={SVGS.ArrowRightWhite}
          spinnerStyle="accept-button-view-spinner"
          spinnerColor={'white'}
          spinnerSize={20}
          loading={approvePoResponse.isLoading}
        />
      </View>
    </ScreenWrapper>
  );
};
