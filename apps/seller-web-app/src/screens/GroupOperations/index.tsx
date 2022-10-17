import React from 'react';
import { Text, View } from 'react-native';
import { GroupOperations } from '@zonofi/seller-components';
export const EditGroupAssignmentLayout = (props) => {
  console.log('props in forward layout', props);
  return (
    <View style={{ flex: 1, width: '100%', paddingHorizontal: 25 }}>
      <GroupOperations {...props} />
    </View>
  );
};
