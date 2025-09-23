import { forwardRef, Ref, useImperativeHandle, useRef } from 'react';
import { ConversationDetailsModalRef } from '../../../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { AssignTeamMembersModal } from './assign-team-members-modal';
import {
  AddTagsModal,
  ConversationInfoModal,
} from '../../conversation-details';
import {
  ConversationData,
  getCurrentConversation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface ConversationDetailsModalGroupProps {
  conversationId: string;
  customerName: string;
  onCreateLoading?: boolean;
  onCreateNewTagPress?: (tagName: string) => void;
}

export const ConversationDetailsModalGroup = forwardRef(
  (
    {
      conversationId = '',
      customerName = '',
      onCreateLoading = false,
      onCreateNewTagPress,
    }: ConversationDetailsModalGroupProps,
    ref: Ref<ConversationDetailsModalRef>
  ) => {
    const currentConversation = useAppSelector(getCurrentConversation);

    const assignMembersModalRef = useRef<BottomSheetModal>(null);
    const conversationInfoModalRef = useRef<BottomSheetModal>(null);
    const addTagsModalRef = useRef<BottomSheetModal>(null);

    useImperativeHandle(ref, () => ({
      onAssignMembersModal: () => {
        assignMembersModalRef.current?.present();
      },
      closeAssignMembersModal: () => {
        assignMembersModalRef.current?.dismiss();
      },
      onConversationInfoModal: () => {
        conversationInfoModalRef.current?.present();
      },
      onAddTagsModal: () => {
        addTagsModalRef.current?.present();
      },
    }));

    return (
      <>
        <AssignTeamMembersModal
          ref={assignMembersModalRef}
          onClose={() => {
            assignMembersModalRef?.current?.dismiss();
          }}
          id={conversationId}
          name={customerName}
        />

        <ConversationInfoModal
          ref={conversationInfoModalRef}
          handleClose={() => conversationInfoModalRef.current?.dismiss()}
          conversation={currentConversation as ConversationData}
        />

        <AddTagsModal
          ref={addTagsModalRef}
          handleClose={() => addTagsModalRef.current?.dismiss()}
          onCreateNewPress={(tagName) => onCreateNewTagPress?.(tagName)}
          onCreateLoading={onCreateLoading}
        />
      </>
    );
  }
);
