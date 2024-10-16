import React from 'react';
import { View } from 'react-native';
import {
  TeamInvites,
} from '@zonofi/seller-components';


export const SentTeamInviteListLayout = (props) => {
  return (
    <View style={{ flex: 1 }}>
       <TeamInvites />
    </View>
  );
};
