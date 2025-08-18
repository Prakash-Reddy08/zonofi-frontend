import { ConversationMessage } from '@zonofi/zono-money-store';
import React from 'react';
import { MessageCard } from '../message-card/message-card';
import './message-list.scss';
import { ListSkeleton } from '../../components';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

interface MessageListProps {
  data: ConversationMessage[];
  isLoading: boolean;
}

export const MessageList: React.FC<MessageListProps> = ({
  data,
  isLoading,
}) => {
  return (
    <div className="conversation-msg-list">
      <div className="conversation-msg-list-header font-semibold">
        <span>Comments</span>
        <span className="sort-order">
          Latest First <ArrowUpwardIcon />
        </span>
      </div>
      {isLoading ? (
        <ListSkeleton />
      ) : (
        data.map(({ pubnubMessage, timetoken, stats }) => (
          <MessageCard
            message={pubnubMessage}
            timetoken={timetoken}
            stats={stats}
          />
        ))
      )}
    </div>
  );
};
