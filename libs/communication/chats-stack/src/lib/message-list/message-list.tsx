import React from 'react';
import {
  MessageEnvelope,
  MessageList as PNMessageList,
} from '@pubnub/react-chat-components';
import '../chat-styles.css';
import MessageItem from '../message-item/message-item';
import MessageActions from '../message-actions/message-actions';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface MessageListProps {}

export const MessageList: React.FC<MessageListProps> = () => {
  return (
    <PNMessageList
      fetchMessages={25}
      messageRenderer={(props) => (
        <MessageItem {...props} channelName="Dummy" />
      )}
      welcomeMessages={{
        message: { id: '1', text: '', type: 'welcome' },
        meta: { welcome: true },
        timetoken: 0,
      }}
      extraActionsRenderer={(props: MessageEnvelope) =>
        !props?.meta?.['welcome'] ? <MessageActions {...props} /> : <View />
      }
    />
  );
};

export default MessageList;
