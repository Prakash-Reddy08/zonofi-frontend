import React, { useState } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import {
  ThreadChannelDetails,
  ThreadEditChannel,
  ThreadAddMember,
} from '@zonofi/seller-components';

export const ThreadChannelDetailsLayout = (props) => {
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
        <ThreadAddMember route={props} onClose={() => setShowMembers(false)} />
      )}
      {showEdit && (
        <ThreadEditChannel route={props} onClose={() => setShowEdit(false)} />
      )}
      {!showMembers && !showEdit && (
        <ThreadChannelDetails
          route={props}
          onNext={() => setShowMembers(true)}
          onCloseChannelDetails={props.onCloseChannelDetails}
          onEdit={() => setShowEdit(true)}
        />
      )}
    </View>
  );
};
