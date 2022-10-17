import React from 'react';
import { Text, View } from 'react-native';
import { ForwardContainer } from '@zonofi/seller-components';

export const ForwardLayout = (props) => {
  return (
    <View style={{ flex: 1, width: '100%', paddingHorizontal: 25 }}>
      <ForwardContainer {...props} />
    </View>
  );
};
