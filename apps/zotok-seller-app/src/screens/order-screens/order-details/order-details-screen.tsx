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
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
import { useGetTrackPODetailsMutation } from '@zonofi/zono-money-store';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { isEmpty } from 'lodash';

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  const [fetchPODetailsApi, pODetailsApiResponse] =
    useGetTrackPODetailsMutation();

  const [unitPrices, setUnitPrices] = useState<{ [key: string]: string }>({});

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

  const poDetailsData = pODetailsApiResponse.data;

  useEffect(() => {
    if (poDetailsData?.lines) {
      const initialPrices: { [key: string]: string } = {};
      poDetailsData.lines.forEach((item, index) => {
        const key = item.productVariantId;
        initialPrices[key] = String(Number(item.unitPrice) / 100);
      });
      setUnitPrices(initialPrices);
    }
  }, [poDetailsData]);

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
                const key = lineItem.productVariantId;

                return (
                  <ProductLineCard
                    key={`${lineItem.productVariantId}-${index}`}
                    lineItem={lineItem}
                    unitPrice={unitPrices[key] ?? ''}
                    onPriceChange={(val) =>
                      setUnitPrices((prev) => ({
                        ...prev,
                        [key]: val,
                      }))
                    }
                    onUpdateQuantity={() => {}}
                    onRemovePress={() => {}}
                  />
                );
              })}
            </View>
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
};
