import React, { useEffect, useMemo } from 'react';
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
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
import { useGetTrackPODetailsMutation } from '@zonofi/zono-money-store';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  const [fetchPODetailsApi, pODetailsApiResponse] =
    useGetTrackPODetailsMutation();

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

  const orderRelatedInfo = useMemo(() => {
    if (!poDetailsData) return [];

    return [
      {
        id: 0,
        icon: SVGS.OrderIconGray,
        title: 'Order ID',
        value: `${poDetailsData.refOrderNumber ?? 'N/A'} • ${
          poDetailsData.skuCount ?? 0
        } SKU’s • ${getCalculatedAmount(poDetailsData.total) ?? 'N/A'}`,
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
        <View className="order-summary-card">
          <OrderStatusBadge status={poDetailsData?.orderState ?? ''} />
          <Text className="order-summary-card-heading font-semibold">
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
      </View>
    </ScreenWrapper>
  );
};
