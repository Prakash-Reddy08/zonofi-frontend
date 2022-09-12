import React from 'react';
import { Text, View } from 'react-native';
import { AddTeamInviteContainer } from '@zonofi/seller-components';

export const AddTeamInviteLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <AddTeamInviteContainer {...props} />
    </View>
  );
};
