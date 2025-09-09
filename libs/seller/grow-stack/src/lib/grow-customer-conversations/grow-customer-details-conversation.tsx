import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import './grow-customer-details-conversation.scss';

import { ReactComponent as ArrowBack } from '@zonofi/svg-icons/arrow_left.svg';
import { ConversationSummary } from './conversation-summary/conversation-summary';
import {
  dispatch,
  getChannel,
  getCurrentConversation,
  updateCurrentConversation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  useGetCommonConverationFunctions,
  useGetConversationMessageList,
} from './hooks';
import { MessageList } from './message-list/message-list';
import { MessageInput } from './message-input/message-input';

interface GrowCustomerDetailsConversationProps {
  conversationId?: string;
  onBackClick?: () => void;
}

export const GrowCustomerDetailsConversation: React.FC<
  GrowCustomerDetailsConversationProps
> = ({ conversationId = '', onBackClick = () => {} }) => {
  // const navigate = useNavigate();
  const currentConversation = useAppSelector(getCurrentConversation);
  const channel = useAppSelector(getChannel);

  // useEffect(() => {
  //   console.log('currentConversation', currentConversation);
  //   if (conversationId !== currentConversation?.conversationId) {
  //     dispatch(updateCurrentConversation(null));
  //     navigate(-1);
  //   }
  // }, [conversationId, currentConversation]);

  const { messages, isLoading, handleSendMsg, oldestFirst, setOldestFirst } =
    useGetConversationMessageList({
      conversationId,
    });
  const { findStatusCategory, onActionPress } =
    useGetCommonConverationFunctions();

  return (
    <div className="grow-customer-details-conversation">
      <ArrowBack
        width={20}
        height={20}
        color="#000000"
        className="grow-customer-details-conversation-back"
        onClick={() => {
          onBackClick();
        }}
      />
      {currentConversation && (
        <ConversationSummary
          findStatusCategory={findStatusCategory}
          onAssignTeamMember={() =>
            onActionPress({
              action: 'assign',
              conversation: currentConversation,
            })
          }
          {...currentConversation}
        />
      )}
      <MessageList
        data={messages}
        isLoading={isLoading}
        oldestFirst={oldestFirst}
        setOldestFirst={setOldestFirst}
      />
      <MessageInput
        channelId={channel?.id}
        conversationId={conversationId}
        handleSendMsg={handleSendMsg}
      />
    </div>
  );
};
