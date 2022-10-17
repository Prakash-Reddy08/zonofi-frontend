import React from 'react';
import { Text, View } from 'react-native';
import { SentTeamInviteListContainer } from '@zonofi/seller-components';

export const SentTeamInviteListLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <SentTeamInviteListContainer {...props} />
    </View>
  );
};
