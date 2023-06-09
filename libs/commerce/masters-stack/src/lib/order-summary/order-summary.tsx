import { LinearGradientCard } from '@zonofi/shared';
import React from 'react';

/* eslint-disable-next-line */

export interface OrderSummaryProps {
  height?: number;
  value?: JSX.Element;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  height,
  value,
}) => {
  return (
    <LinearGradientCard
      cardStyle={{
        borderRadius: 4,
        margin: 10,
        height: height ? height : 196,
        padding: 10,
      }}
    >
      {value}
    </LinearGradientCard>
  );
};

export default OrderSummary;
