import { GradientView } from '@zonofi/shared';
import React from 'react';
import {
  OrderDetailsSummary,
  OrderDetailsTable,
} from '@zonofi/commerce/order-stack';

interface OrderDetailsScreenProps {}

export const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = () => {
  const orderStatus = 'draft';
  return (
    <GradientView>
      <OrderDetailsSummary orderStatus={orderStatus} />
      <OrderDetailsTable orderStatus={orderStatus} />
    </GradientView>
  );
};
