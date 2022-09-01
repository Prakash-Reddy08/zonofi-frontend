import React, {useState} from 'react';
import {Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ChannelDetails from '../../../Features/ChannelDetails';
import AddMembers from '../../../Features/ChannelDetails/AddMember';

import EditChannel from '../../../Features/ChannelDetails/EditChannel';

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
        <AddMembers route={props} onClose={() => setShowMembers(false)} />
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

export default ChannelDetailsLayout;
