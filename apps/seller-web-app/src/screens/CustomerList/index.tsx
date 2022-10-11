import { CustomerListContainer } from '@zonofi/seller-components';
import React from 'react';
import { Text, View } from 'react-native';

export const CustomerListLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <CustomerListContainer {...props} />
    </View>
  );
};
