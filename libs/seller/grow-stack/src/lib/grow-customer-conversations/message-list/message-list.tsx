import React, { useEffect } from 'react';
import { ConversationMessage } from '@zonofi/seller-rtk-store';
import { MessageCard } from '../message-card/message-card';
import './message-list.scss';
// import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
// import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { MessageInput } from '../message-input/message-input';
import { ConversationSendMessageDropdown } from '../constants';

interface MessageListProps {
  data: ConversationMessage[];
  isLoading: boolean;
  channelId: string;
  conversationId: string;
  handleSendMsg: () => void;
  oldestFirst?: boolean;
  setOldestFirst?: (val: boolean) => void;
  selectedOption: ConversationSendMessageDropdown;
  setSelectedOption: (val: ConversationSendMessageDropdown) => void;
}

export const MessageList: React.FC<MessageListProps> = ({
  data,
  isLoading,
  channelId,
  conversationId,
  handleSendMsg,
  // oldestFirst = false,
  // setOldestFirst = () => {},
  selectedOption,
  setSelectedOption,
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
        selectedOption={selectedOption}
        setSelectedOption={setSelectedOption}
      />
      {data.map(
        ({
          pubnubMessage,
          message = {} as {
            text: string;
            actionBy?: {
              email: string;
              firstName: string;
            };
          },
          timetoken,
          stats,
          isInternalNote,
          isWidgetChat,
          chatId,
        }) => (
          <MessageCard
            key={timetoken}
            message={pubnubMessage}
            internalNoteMessage={message}
            timetoken={timetoken}
            stats={stats}
            isInternalNote={isInternalNote}
            chatId={chatId}
            isWidgetChat={isWidgetChat}
          />
        )
      )}
    </div>
  );
};
