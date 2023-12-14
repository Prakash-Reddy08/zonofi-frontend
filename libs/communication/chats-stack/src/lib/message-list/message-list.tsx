import React from 'react';
import { MessageList as PNMessageList } from '@pubnub/react-chat-components';
import '../chat-styles.css';

/* eslint-disable-next-line */
export interface MessageListProps {}

export const MessageList: React.FC<MessageListProps> = () => {
  return <PNMessageList />;
};

export default MessageList;
