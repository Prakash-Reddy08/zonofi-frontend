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
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
import {
  POLine,
  PoOrderDetailsResponse,
  useEditOrderMutation,
  useGetTrackPODetailsMutation,
  useUpdateDiscountAndPriceOrderMutation,
} from '@zonofi/zono-money-store';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { isEmpty } from 'lodash';

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  const [fetchPODetailsApi, pODetailsApiResponse] =
    useGetTrackPODetailsMutation();
  const [updatePriceAndDiscountApi, updatePriceAndDiscountResponse] =
    useUpdateDiscountAndPriceOrderMutation();
  const [updateEditOrderApi, updateEditOrderResponse] = useEditOrderMutation();
  const [removeOrderLineApi, removeOrderLineResponse] = useEditOrderMutation();

  const [poDetailsData, setPoDetailsData] = useState<PoOrderDetailsResponse>();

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
      updatePriceAndDiscountResponse.data
    ) {
      patchOrderLines(updatePriceAndDiscountResponse.data, setPoDetailsData);
    }
  }, [updatePriceAndDiscountResponse]);

  useEffect(() => {
    if (updateEditOrderResponse.isSuccess && updateEditOrderResponse.data) {
      patchOrderLines(updateEditOrderResponse.data, setPoDetailsData);
    }
  }, [updateEditOrderResponse]);

  useEffect(() => {
    if (removeOrderLineResponse.isSuccess && removeOrderLineResponse.data) {
      patchRemovedOrderLines(removeOrderLineResponse.data, setPoDetailsData);
    }
  }, [removeOrderLineResponse]);

  return (
    <ScreenWrapper>
      <Header
        title="Order Details"
        onLeftPress={() => navigate(-1)}
        leftIcon={SVGS.BackArrow}
      />

      <View className="order-details-container">
        <View className="order-details-summary-card">
          <OrderStatusBadge status={poDetailsData?.orderState ?? ''} />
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
          onPress={() => {}}
        />
        <CommonButton
          text="Accept Order"
          buttonStyle="accept-button-view"
          onPress={() => {}}
          icon={SVGS.ArrowRightWhite}
        />
      </View>
    </ScreenWrapper>
  );
};
