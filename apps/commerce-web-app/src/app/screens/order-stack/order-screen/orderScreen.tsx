import React from 'react';
import { GradientView } from '@zonofi/shared';
import { OrderContainer } from '@zonofi/commerce/order-stack';

interface OrderScreenProps {
  prop1?: string;
}

export const OrderScreen: React.FC<OrderScreenProps> = () => {
  return (
    <GradientView>
      <OrderContainer />
    </GradientView>
  );
};
