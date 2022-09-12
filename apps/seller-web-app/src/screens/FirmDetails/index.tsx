import React from 'react';
import { View } from 'react-native';
import { FirmDetails } from '@zonofi/seller-components';

export const FirmDetailsLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <FirmDetails {...props} />
    </View>
  );
};
