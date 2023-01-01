import { colors, LinearGradientCard } from '@zonofi/shared';
import React from 'react';
import {
  OrderDetailsSummary,
  OrderDetailsTable,
} from '@zonofi/commerce-order-stack';

interface OrderDetailsScreenProps {}

export const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = () => {
  const orderStatus = 'draft';
  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
      cardStyle={{ flex: 1 }}
    >
      <OrderDetailsSummary orderStatus={orderStatus} />
      <OrderDetailsTable orderStatus={orderStatus} />
    </LinearGradientCard>
  );
};
