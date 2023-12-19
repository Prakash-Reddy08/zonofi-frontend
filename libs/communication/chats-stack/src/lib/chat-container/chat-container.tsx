import { Chat } from '@pubnub/react-chat-components';
import { globalStyles } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import MessageList from '../message-list/message-list';
import MessageInput from '../message-input/message-input';

/* eslint-disable-next-line */
export interface ChatContainerProps {}

export const ChatContainer: React.FC<ChatContainerProps> = () => {
  return (
    <View
      style={[
        globalStyles.alignSelfStretch,
        globalStyles.flex1,
        globalStyles.pH16,
      ]}
    >
      <Chat
        channels={['9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd']}
        currentChannel={'9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd'}
        theme="light"
      >
        <MessageList />
        <MessageInput />
      </Chat>
    </View>
  );
};

export default ChatContainer;
