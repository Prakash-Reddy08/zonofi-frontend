import { GradientView } from '@zonofi/shared';
import React from 'react';
import { OrderDetailsSummary } from '@zonofi/commerce-order-stack';
import AddOrder from 'libs/commerce/order-stack/src/lib/add-order/add-order';

interface OrderDetailsScreenProps {}

export const EmptyOrderScreen: React.FC<OrderDetailsScreenProps> = () => {
  const orderStatus = 'draft';
  return (
    <GradientView>
      <OrderDetailsSummary orderStatus={orderStatus} />
      <AddOrder />
    </GradientView>
  );
};
