import React from 'react';
import { ConversationModalState, ConvervationModalVariant } from '../../types';
import { AssignModal } from './assign-modal/assign-modal';
import { UpdateStatusModal } from './update-status-modal/update-status-modal';
import { ConversationData } from '@zonofi/zono-money-store';
import { MoreActionsModal } from './more-actions-modal/more-actions-modal';

interface ConversationsModalGroupProps {
  modalState: ConversationModalState;
  onCloseModal: () => void;
  updateConversations: (item: ConversationData) => void;
  onActionPress: (payload: {
    action: ConvervationModalVariant;
    conversation: ConversationData;
  }) => void;
}

export const ConversationsModalGroup: React.FC<
  ConversationsModalGroupProps
> = ({ modalState, onCloseModal, updateConversations, onActionPress }) => {
  const { conversation, open, variant } = modalState;
  console.log({ modalState });

  return (
    <React.Fragment>
      <AssignModal
        open={open && variant === 'assign'}
        onClose={onCloseModal}
        customerName={conversation.customerName ?? ''}
        conversationId={conversation.conversationId}
        assignedTeamMembers={conversation.metadata?.assignedTo ?? []}
        updateConversations={updateConversations}
      />
      <MoreActionsModal
        open={open && variant === 'more'}
        onClose={onCloseModal}
        customerName={conversation.customerName ?? ''}
        onActionPress={(action) => onActionPress({ action, conversation })}
      />
      <UpdateStatusModal
        open={open && variant === 'update-status'}
        onClose={onCloseModal}
        customerName={conversation.customerName ?? ''}
        conversationId={conversation.conversationId}
        currentStatus={conversation.status}
        updateConversations={updateConversations}
      />
    </React.Fragment>
  );
};
