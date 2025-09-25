import { ConversationMessage } from '@zonofi/zono-money-store';
import React, { useEffect } from 'react';
import { MessageCard } from '../message-card/message-card';
import './message-list.scss';
import { ListSkeleton } from '../../components';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

interface MessageListProps {
  data: ConversationMessage[];
  isLoading: boolean;
  oldestFirst?: boolean;
  setOldestFirst?: (val: boolean) => void;
}

export const MessageList: React.FC<MessageListProps> = ({
  data,
  isLoading,
  oldestFirst = false,
  setOldestFirst = () => {},
}) => {
  useEffect(() => {
    if (data) {
      console.log('messages list : ', data);
    }
  }, [data]);

  return (
    <div className="conversation-msg-list">
      <div className="conversation-msg-list-header font-semibold">
        <span>Comments</span>
        <span
          className="sort-order"
          onClick={() => setOldestFirst(!oldestFirst)}
        >
          {!oldestFirst ? 'Latest First' : 'Oldest First'}{' '}
          {!oldestFirst ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
        </span>
      </div>
      {data.map(({ isInternalNote, pubnubMessage, timetoken, stats }) => (
        <MessageCard
          key={timetoken}
          message={pubnubMessage}
          timetoken={timetoken}
          stats={stats}
          isInternalNote={isInternalNote}
        />
      ))}
    </div>
  );
};
