import React from 'react';
import {Text, View} from 'react-native';
import SuccessWorkspace from '../../../Features/SuccessWorkspace';

const SuccessWorkspaceLayout = (props) => {
  const {route} = props;
  const {
    params: {workspaceId},
  } = route;
  return (
    <View style={{flex: 1}}>
      <SuccessWorkspace {...props} workspaceId={workspaceId} />
    </View>
  );
};

export default SuccessWorkspaceLayout;
