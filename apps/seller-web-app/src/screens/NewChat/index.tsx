import React from 'react';
import {Text, View} from 'react-native';
import NewChatContainer from '../../../Features/NewChat';

const NewChatLayout = (props) => {
  return (
    <View style={{flex: 1}}>
      <NewChatContainer {...props} urlParams={props.route?.params || {}} />
    </View>
  );
};

export default NewChatLayout;
