import React, { useState } from 'react';
import './grow-customer-details-conversation.scss';

import { ConversationSummary } from './conversation-summary/conversation-summary';
import {
  ConversationData,
  getChannel,
  getCurrentConversation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  useGetCommonConverationFunctions,
  useGetConversationMessageList,
} from './hooks';
import { MessageList } from './message-list/message-list';
import { SHARED_SVGS } from '@zonofi/shared';
import { AssignTeamMemberDrawer } from './assign-team-member-drawer/assign-team-member-drawer';
import { ToastMessageProps, ZoToast } from '@zonofi/zo-components';
import { ReactComponent as InfoIcon } from '@zonofi/svg-icons/info.svg';

interface GrowCustomerDetailsConversationProps {
  conversationId?: string;
  onBackClick?: () => void;
  updateConversations?: (item: ConversationData) => void;
}

export const GrowCustomerDetailsConversation: React.FC<
  GrowCustomerDetailsConversationProps
> = ({
  conversationId = '',
  onBackClick = () => {},
  updateConversations = () => {},
}) => {
  const currentConversation = useAppSelector(
    getCurrentConversation
  ) as ConversationData;

  console.log('currentConversation: ', currentConversation, conversationId);
  const channel = useAppSelector(getChannel);

  console.log('channel: ', channel);

  const {
    messages,
    isLoading,
    handleSendMsg,
    oldestFirst,
    setOldestFirst,
    updateConversationTags,
    conversationTags,
    createNewConversationTag,
    removeCurrentTag,
  } = useGetConversationMessageList({
    conversationId,
    tags: currentConversation?.metadata?.tags,
  });
  const { onActionPress, modalState } = useGetCommonConverationFunctions();

  const [open, setOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastMessageProps>({
    toastMessage: '',
    displayToast: false,
    type: 'success',
  });
  const [loadingUpdateTeamMember, setLoadingUpdateTeamMember] =
    useState<boolean>(false);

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
        <span className="grow-customer-details-conversation-header-title primary-font-regular seller-font-size-sub-heading">
          Conversation Details
        </span>
      </div>
      <div className="grow-customer-details-conversation-body">
        {currentConversation && (
          <ConversationSummary
            key={currentConversation.status}
            updateConversations={updateConversations}
            modalState={modalState}
            setToast={setToast}
            loading={loadingUpdateTeamMember}
            setLoading={setLoadingUpdateTeamMember}
            conversationTags={conversationTags}
            updateConversationTags={updateConversationTags}
            createNewTag={createNewConversationTag}
            removeCurrentTag={removeCurrentTag}
            onAssignTeamMember={() => {
              onActionPress({
                action: 'assign',
                conversation: currentConversation,
              });
              setOpen(true);
            }}
          />
        )}
        <MessageList
          data={messages}
          isLoading={isLoading}
          oldestFirst={oldestFirst}
          setOldestFirst={setOldestFirst}
          channelId={channel?.id}
          conversationId={conversationId}
          handleSendMsg={handleSendMsg}
        />
      </div>
      {/* <MessageInput
        channelId={channel?.id}
        conversationId={conversationId}
        handleSendMsg={handleSendMsg}
      /> */}
      <AssignTeamMemberDrawer
        openDrawer={open}
        onClose={() => setOpen(false)}
        conversationId={conversationId}
        updateConversations={updateConversations}
        modalState={modalState}
        setToast={setToast}
        setLoading={setLoadingUpdateTeamMember}
      />
      <ZoToast
        toastMessage={toast?.toastMessage}
        displayToast={toast?.displayToast}
        type={toast.type}
        toastTime={2.2}
        startAdornment={
          <img
            src={SHARED_SVGS.TickDoneCheckGreen}
            width={16}
            height={16}
            alt="success icon in toast"
          />
        }
      />
    </div>
  );
};
