import EmptyOrderContainer from 'libs/seller/components/src/lib/Commerce/orders/emptyOrder/EmptyOrderContainer';
import OrderContainer from 'libs/seller/components/src/lib/Commerce/orders/OrderContainer';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

export const OrdersLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      {<EmptyOrderContainer {...props} />}
      {/* <OrderContainer {...props} /> */}
    </LinearGradient>
  );
};
