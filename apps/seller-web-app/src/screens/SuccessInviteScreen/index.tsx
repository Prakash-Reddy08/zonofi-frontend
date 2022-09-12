import React from 'react';
import { Text, View } from 'react-native';
import { SuccessInviteScreen } from '@zonofi/seller-components';

export const SuccessInviteLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <SuccessInviteScreen {...props} />
    </View>
  );
};
