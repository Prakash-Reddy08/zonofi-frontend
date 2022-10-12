import React from 'react';
import { View } from 'react-native';
import { Details } from '@zonofi/seller-components';

export const FirmDetailsLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <Details {...props} />
    </View>
  );
};
