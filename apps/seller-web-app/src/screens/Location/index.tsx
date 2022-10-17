import React from 'react';
import { Text, View } from 'react-native';
import { Location } from '@zonofi/seller-components';

export const LocationLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <Location {...props} />
    </View>
  );
};
