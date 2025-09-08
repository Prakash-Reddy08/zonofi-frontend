import React, { useState } from 'react';
import { ConversationModalState, ConvervationModalVariant } from '../../types';
import { AssignModal } from './assign-modal/assign-modal';
import { UpdateStatusModal } from './update-status-modal/update-status-modal';
import { ConversationData, FilterRoute } from '@zonofi/zono-money-store';
import { MoreActionsModal } from './more-actions-modal/more-actions-modal';
import { FilterModal } from '../../components';
import {
  ToastMessageProps,
  ZoToast,
} from '@zonofi/zo-components/toast/zo-toast';
import { ReactComponent as InfoIcon } from '@zonofi/svg-icons/info.svg';

interface ConversationsModalGroupProps {
  modalState: ConversationModalState;
  onCloseModal: () => void;
  updateConversations: (item: ConversationData) => void;
  onActionPress: (payload: {
    action: ConvervationModalVariant;
    conversation: ConversationData;
  }) => void;
  filterState?: {
    open: boolean;
    page: string;
    close: () => void;
  };
}

export const ConversationsModalGroup: React.FC<
  ConversationsModalGroupProps
> = ({
  modalState,
  onCloseModal,
  updateConversations,
  onActionPress,
  filterState,
}) => {
  const { conversation, open, variant } = modalState;
  const [toast, setToast] = useState<ToastMessageProps>({
    toastMessage: '',
    displayToast: false,
    type: 'success',
  });

  return (
    <React.Fragment>
      <AssignModal
        open={open && variant === 'assign'}
        onClose={onCloseModal}
        customerName={conversation.customerName ?? ''}
        conversationId={conversation.conversationId}
        assignedTeamMembers={conversation.metadata?.assignedTo ?? []}
        updateConversations={updateConversations}
        toast={toast}
        setToast={setToast}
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
      {filterState && (
        <FilterModal
          onClose={filterState.close}
          open={filterState.open}
          route={FilterRoute.Conversation}
          filterPage={filterState.page}
        />
      )}
      <ZoToast
        toastMessage={toast?.toastMessage}
        displayToast={toast?.displayToast}
        type={toast.type}
        toastTime={2.2}
        startAdornment={<InfoIcon color="#249f6c" width={16} height={16} />}
      />
    </React.Fragment>
  );
};
