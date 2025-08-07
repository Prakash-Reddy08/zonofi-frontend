import { ConversationMessage } from '@zonofi/zono-money-store';
import React from 'react';
import { MessageCard } from '../message-card/message-card';
import './message-list.scss';

interface MessageListProps {
  data: ConversationMessage[];
}

export const MessageList: React.FC<MessageListProps> = ({ data }) => {
  return (
    <div className="conversation-msg-list">
      {data.map(({ pubnubMessage, timetoken, message }) => (
        <MessageCard message={pubnubMessage} timetoken={timetoken} />
      ))}
    </div>
  );
};
