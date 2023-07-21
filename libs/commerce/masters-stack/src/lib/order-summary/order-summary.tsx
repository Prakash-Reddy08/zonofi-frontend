import { LinearGradientCard } from '@zonofi/shared';
import React, { useRef } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */

export interface OrderSummaryProps {
  height?: number;
  value?: JSX.Element;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  height,
  value,
}) => {
  const componentRef = useRef(null) as any;

  const handleLayout = () => {
    componentRef.current.measure(
      (_x: any, _y: any, width: any, _height: any) => {
        console.log('Width:', width); // Width in pixels
      }
    );
  };

  return (
    <View ref={componentRef} onLayout={handleLayout}>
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
    </View>
  );
};

export default OrderSummary;
