import { ReduxContainerInvoiceScreen } from '@zonofi/seller-components';
import React from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export const InvoiceLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <ReduxContainerInvoiceScreen {...props} />
    </LinearGradient>
  );
};
