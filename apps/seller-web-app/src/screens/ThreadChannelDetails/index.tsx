import React, {useState} from 'react';
import {Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ThreadAddMembers from '../../../Features/ThreadChannelDetails/AddMember';

import ThreadEditChannel from '../../../Features/ThreadChannelDetails/EditChannel';
import ThreadChannelDetails from '../../../Features/ThreadChannelDetails';

const ChannelDetailsLayout = (props) => {
  const [showMembers, setShowMembers] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#21222b',
      }}>
      {showMembers && (
        <ThreadAddMembers route={props} onClose={() => setShowMembers(false)} />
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

export default ChannelDetailsLayout;
