import {
  AssignModal,
  ConversationList,
  useGetConversationList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import React from 'react';

export const ConversationListScreen: React.FC = () => {
  const {
    conversationsData,
    onAssignTeamMemberPress,
    modalState,
    onCloseModal,
    assignedTeamMembers,
    onScroll,
    lastItemRef,
    isPageLoading,
    isLoading,
    updateConversations,
  } = useGetConversationList();

  return (
    <BaseLayout
      headerProps={{ title: 'Conversations' }}
      screenProps={{ onScroll }}
    >
      <ConversationList
        data={conversationsData}
        onAssignTeamMemberPress={onAssignTeamMemberPress}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        isPageLoading={isPageLoading}
        isLoading={isLoading}
      />
      <AssignModal
        open={modalState.open && modalState.variant === 'assign'}
        onClose={onCloseModal}
        customerName={modalState.customerName}
        conversationId={modalState.conversationId}
        assignedTeamMembers={assignedTeamMembers}
        updateConversations={updateConversations}
      />
    </BaseLayout>
  );
};
