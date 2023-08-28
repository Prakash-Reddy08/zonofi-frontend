import React from 'react';
import { Text, View } from 'react-native';
import {
  SentTeamInviteListContainer,
  TeamInvites,
} from '@zonofi/seller-components';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

export const SentTeamInviteListLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
      {useGetConnectedPOD().pod === 'pharmConnect' ? <TeamInvites /> : <SentTeamInviteListContainer {...props} />}
    </View>
  );
};
