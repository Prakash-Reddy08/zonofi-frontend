import React from 'react';
import { Text, View } from 'react-native';
import SendTeamInviteList from '../../../Features/SentTeamInviteList';

const SentTeamInviteListLayout = (props) => {
  
  return (
    <View style={{ flex: 1 }}>
      <SendTeamInviteList {...props} />
    </View>
  );
};

export default SentTeamInviteListLayout;
