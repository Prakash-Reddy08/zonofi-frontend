import React from 'react';
import AddOrder from 'libs/commerce/order-stack/src/lib/add-order/add-order';
import LinearGradient from 'react-native-linear-gradient';
import { EmptyOrderHeader } from '@zonofi/commerce/order-stack';

interface EmptyOrderScreenProps {}

export const EmptyOrderScreen: React.FC<EmptyOrderScreenProps> = () => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        padding: 5,
      }}
    >
      <EmptyOrderHeader />
      <AddOrder />
    </LinearGradient>
  );
};
