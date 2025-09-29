import React, { useEffect } from 'react';
import { ConversationMessage } from '@zonofi/seller-rtk-store';
import { MessageCard } from '../message-card/message-card';
import './message-list.scss';
// import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
// import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { MessageInput } from '../message-input/message-input';

interface MessageListProps {
  data: ConversationMessage[];
  isLoading: boolean;
  channelId: string;
  conversationId: string;
  handleSendMsg: () => void;
  oldestFirst?: boolean;
  setOldestFirst?: (val: boolean) => void;
}

export const MessageList: React.FC<MessageListProps> = ({
  data,
  isLoading,
  channelId,
  conversationId,
  handleSendMsg,
  // oldestFirst = false,
  // setOldestFirst = () => {},
}) => {
  useEffect(() => {
    if (data) {
      console.log('messages list : ', data);
    }
  }, [data]);

  return (
    <div className="conversation-msg-list">
      {/* <div className="conversation-msg-list-header primary-font-semibold">
        <span
          className="sort-order"
          onClick={() => setOldestFirst(!oldestFirst)}
        >
          {!oldestFirst ? 'Latest First' : 'Oldest First'}{' '}
          {!oldestFirst ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
        </span>
      </div> */}
      <MessageInput
        channelId={channelId}
        conversationId={conversationId}
        handleSendMsg={handleSendMsg}
        isLoading={isLoading}
      />
      {data.map(({ pubnubMessage, timetoken, stats }) => (
        <MessageCard
          key={timetoken}
          message={pubnubMessage}
          timetoken={timetoken}
          stats={stats}
        />
      ))}
    </div>
  );
};
