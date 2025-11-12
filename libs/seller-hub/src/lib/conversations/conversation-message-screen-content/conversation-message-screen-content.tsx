import React, { useEffect } from 'react';
import { MessageList } from '../message-list/message-list';
import { MessageInput } from '../message-input/message-input';
import { ConversationsModalGroup } from '../conversations-modal-group/conversations-modal-group';
import { useParams } from 'react-router-dom';
import {
  dispatch,
  getChannel,
  getCurrentConversation,
  getWorkspaceId,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetConversationsQuery,
} from '@zonofi/zono-money-store';
import { useGetConversationMessageList } from '../hooks/get-conversation-message-list';
import { useGetCommonConverationFunctions } from '../hooks/get-common-conversation-functions';
import { ConversationSummary } from '../conversation-summary/conversation-summary';
import './conversation-messages-screen-content.scss';

export const ConversationMessageScreenContent: React.FC = () => {
  const { conversationId: conversationId = '' } = useParams();

  const currentConversation = useAppSelector(getCurrentConversation);

  const channel = useAppSelector(getChannel);

  const [fetchConversations, conversationsResponse] =
    useLazyGetConversationsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    console.log('currentConversation', currentConversation);
    if (conversationId !== currentConversation?.conversationId) {
      fetchConversations({
        sellerWorkspaceId: workspaceId,
        conversationId,
        limit: 1,
      });
    }
  }, [conversationId, currentConversation]);

  useEffect(() => {
    if (conversationsResponse.isSuccess && conversationsResponse.data?.data) {
      const conversation = Array.isArray(conversationsResponse.data.data[0])
        ? conversationsResponse.data.data[0][0]
        : conversationsResponse.data.data[0];
      dispatch(updateCurrentConversation(conversation));
    }
  }, [conversationsResponse]);

  const { messages, isLoading, handleSendMsg, oldestFirst, setOldestFirst } =
    useGetConversationMessageList({
      conversationId,
    });
  const {
    findStatusCategory,
    onActionPress,
    updateSelectedConversation,
    modalState,
    onCloseModal,
    findTagType,
  } = useGetCommonConverationFunctions();

  return (
    <div className="conversation-messages-screen-content">
      {currentConversation && (
        <ConversationSummary
          findStatusCategory={findStatusCategory}
          findTagType={findTagType}
          onAssignTeamMember={() =>
            onActionPress({
              action: 'assign',
              conversation: currentConversation,
            })
          }
          onAddTag={() =>
            onActionPress({
              action: 'tags',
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
      <ConversationsModalGroup
        modalState={modalState}
        onCloseModal={onCloseModal}
        updateConversations={updateSelectedConversation}
        onActionPress={onActionPress}
        findTagType={findTagType}
      />
    </div>
  );
};
