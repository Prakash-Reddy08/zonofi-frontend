import React from 'react';
import {Text, View} from 'react-native';
import SuccessInviteScreen from '../../../Features/SuccessInviteScreen';

const SuccessInviteLayout = (props) => {
  return (
    <View style={{flex:1}}>
      <SuccessInviteScreen {...props} />
    </View>
  );
};

export default SuccessInviteLayout;
