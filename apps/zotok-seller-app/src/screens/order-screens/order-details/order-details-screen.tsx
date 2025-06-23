import React from 'react';
import './order-details-screen.scss';
import {
  Header,
  ScreenWrapper,
  SVGS,
  View,
  Text,
  OrderStatusBadge,
  OrderInfoCard,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';

export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();

  const orderRelatedInfo = [
    {
      id: 0,
      icon: SVGS.OrderIconGray,
      title: 'Order ID',
      value: '#4IXIYFH • 65 SKU’s • 20,854',
    },
    {
      id: 2,
      icon: SVGS.UserIconGray,
      title: 'Order By',
      value: 'Ojaswini Kurabar',
    },
    {
      id: 3,
      icon: SVGS.TagIconGray,
      title: 'Tags',
      value: [
        {
          id: 0,
          name: 'New Order',
        },
        {
          id: 1,
          name: 'Workday',
        },
      ],
    },
  ];

  return (
    <ScreenWrapper>
      <Header
        title="Order Details"
        onLeftPress={() => navigate(-1)}
        leftIcon={SVGS.BackArrow}
      />

      <View className="order-details-container">
        <View className="order-summary-card">
          <OrderStatusBadge status="SubmittedByCustomer" />
          <Text className="order-summary-card-heading font-semibold">
            {'Order from SV Enterprises'}
          </Text>

          {orderRelatedInfo.map((item) => {
            return (
              <OrderInfoCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                value={item.value}
              />
            );
          })}
        </View>
      </View>
    </ScreenWrapper>
  );
};
