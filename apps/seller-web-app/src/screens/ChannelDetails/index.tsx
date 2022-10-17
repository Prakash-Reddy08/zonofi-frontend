import React, { useState } from 'react';
import { View } from 'react-native';
import {
  ChannelDetails,
  AddMember,
  EditChannel,
} from '@zonofi/seller-components';

export const ChannelDetailsLayout = (props) => {
  const [showMembers, setShowMembers] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#21222b',
      }}
    >
      {showMembers && (
        <AddMember route={props} onClose={() => setShowMembers(false)} />
      )}
      {showEdit && (
        <EditChannel route={props} onClose={() => setShowEdit(false)} />
      )}
      {!showMembers && !showEdit && (
        <ChannelDetails
          route={props}
          onNext={() => setShowMembers(true)}
          onCloseChannelDetails={props.onCloseChannelDetails}
          onEdit={() => setShowEdit(true)}
        />
      )}
    </View>
  );
};
