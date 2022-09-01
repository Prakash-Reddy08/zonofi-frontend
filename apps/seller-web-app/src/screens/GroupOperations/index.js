import React from 'react';
import { Text, View } from 'react-native';
import GroupOPerations from '../../../Features/GroupOperations';
const EditGroupAssignmentLayout = (props) => {
  console.log('props in forward layout', props);
  return (
    <View style={{ flex: 1, width: '100%', paddingHorizontal: 25 }}>
      <GroupOPerations {...props} />
    </View>
  );
};

export default EditGroupAssignmentLayout;
