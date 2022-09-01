import React from 'react';
import {Text, View} from 'react-native';
import AddTeamInvite from '../../../Features/AddTeamInvite';

const AddTeamInviteLayout = (props) => {
  return (
    <View style={{flex:1}}>
      <AddTeamInvite {...props} />
    </View>
  );
};

export default AddTeamInviteLayout;
