import React from 'react';
import { Text, View } from 'react-native';
import { CustomersList } from '@zonofi/seller-components';

export const CustomerListLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <CustomersList {...props} />
    </View>
  );
};
