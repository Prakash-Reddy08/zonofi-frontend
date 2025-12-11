import { ScreenWrapper } from '../../layout';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';
import {
  ConversationsModalGroup,
  ConversationSummary,
  MessageInput,
  MessageList,
  onClickBackToWhatsapp,
  SVGS,
  useGetCommonConverationFunctions,
  useGetConversationMessageList,
} from '@zonofi/seller-hub';
import {
  dispatch,
  getChannel,
  getCurrentConversation,
  getWorkspaceId,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetConversationsQuery,
} from '@zonofi/zono-money-store';

export const ConversationMessagesScreen: React.FC = () => {
  const params = useParams();
  const conversationId = params['conversationId'] ?? '';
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
        ? (conversationsResponse.data.data?.[0]?.[0] ?? {})
        : (conversationsResponse.data.data?.[0] ?? {});
      dispatch(updateCurrentConversation(conversation));
    }
  }, [conversationsResponse]);

  const { messages, isLoading, handleSendMsg, oldestFirst, setOldestFirst } =
    useGetConversationMessageList({
      conversationId,
    });
  const phoneNumber = currentConversation?.customerPhone?.slice(1);
  const {
    findStatusCategory,
    onActionPress,
    updateSelectedConversation,
    modalState,
    onCloseModal,
    findTagType,
  } = useGetCommonConverationFunctions();

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: currentConversation?.customerName ?? '-',
          rightIcons: phoneNumber
            ? [
                {
                  icon: <PhoneIcon color="#FFFFFF" />,
                  onPress: () => (window.location.href = `tel:${phoneNumber}`),
                },
                {
                  icon: SVGS.Whatsapp,
                  onPress: () =>
                    onClickBackToWhatsapp({ whatsappPhoneNo: phoneNumber }),
                },
              ]
            : [],
        }}
      >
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
      </ScreenWrapper>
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
    </>
  );
};
