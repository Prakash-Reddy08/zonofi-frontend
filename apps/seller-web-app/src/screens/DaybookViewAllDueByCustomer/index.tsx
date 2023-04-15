import React from 'react';
import { ViewAllCustomer } from '@zonofi/seller-components';
import LinearGradient from 'react-native-linear-gradient';

const DaybookViewAllDueByCustomer = () => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <ViewAllCustomer />
    </LinearGradient>
  );
};

export default DaybookViewAllDueByCustomer;
