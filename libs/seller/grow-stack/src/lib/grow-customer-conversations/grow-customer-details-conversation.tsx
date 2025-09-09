import React, { useEffect } from 'react';
import './grow-customer-details-conversation.scss';

import { ReactComponent as ArrowBack } from '@zonofi/svg-icons/back-arrow.svg';
import { ConversationSummary } from './conversation-summary/conversation-summary';
import {
  getChannel,
  getCurrentConversation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  useGetCommonConverationFunctions,
  useGetConversationMessageList,
} from './hooks';
import { MessageList } from './message-list/message-list';
import { MessageInput } from './message-input/message-input';
import { SHARED_SVGS } from '@zonofi/shared';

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
      <div
        className="grow-customer-details-conversation-header"
        onClick={() => {
          onBackClick?.();
        }}
      >
        <img
          src={SHARED_SVGS.BackArrowLT}
          alt="back arrow"
          width={20}
          height={20}
        />
        <span className="grow-customer-details-conversation-header-title primary-font-regular seller-font-size-regular">
          Go back to all conversations
        </span>
      </div>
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
