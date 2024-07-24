import React, { useEffect, useMemo, useState } from 'react';
import {
  Chat,
  ChatActionDrawer,
  ChatHeader,
  MessageInput,
  MessageList,
  ThreadFooter,
} from '@zonofi/communication-chats-stack';
import _ from 'lodash';
import {
  getCurrentChannel,
  useAppSelector,
  ChannelTypeEnum,
  getSelectedMessage,
  actionToastContent,
  MultiToastType,
  updateActionToastData,
  dispatch,
  getUnreadMesssageCount,
  updateUnreadMessageCount,
  updateSelectedMessage,
} from '@zonofi/seller-rtk-store';
import { Conversation, deleteMessage } from '@zonofi/chats-web';
import { WarningModal } from '@zonofi/shared';
import { usePubNub } from 'pubnub-react';

interface ConversationProps {
  setDetailsDrawer: (val?: boolean) => void;
  addCustomerModal?: () => void;
}

export const ConversationView: React.FC<ConversationProps> = ({
  setDetailsDrawer,
  addCustomerModal,
}) => {
  // const channel = useAppSelector(getCurrentChannel);
  // const { id: currentChannelId, type } = channel || {};
  // const threadTypes = [
  //   ChannelTypeEnum.THREAD,
  //   ChannelTypeEnum.ISSUETHREAD,
  //   ChannelTypeEnum.CUSTOMERTHREAD,
  // ] as string[];

  // const isClosedThread = threadTypes.includes(type) && !channel?.isActive;

  // const canType = useMemo(
  //   () =>
  //     !_.isEmpty(currentChannelId) &&
  //     !isClosedThread &&
  //     !([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
  //       type
  //     ),
  //   [currentChannelId, isClosedThread, type]
  // );

  const pubnub = usePubNub();
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const { channel } = envelope || {};
  const unReadMessagesCount =
    useAppSelector(getUnreadMesssageCount)?.[channel || '']?.count || 0;
  const [openWarningModal, setOpenWarningModal] = useState(false);

  const onDeleteMessage = () => {
    const onSuccess = () => {
      if (unReadMessagesCount !== 0) {
        dispatch(
          updateUnreadMessageCount({
            [channel]: {
              count: unReadMessagesCount - 1,
            },
          })
        );
      }
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.SUCCESS,
      });
      setOpenWarningModal(false);
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
      dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
    };
    const onError = () => {
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.ERROR,
      });
      setOpenWarningModal(false);
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
      dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
    };
    deleteMessage(pubnub, envelope, onSuccess, onError);
  };

  useEffect(() => {
    switch (action) {
      case 'delete':
        setOpenWarningModal(true);
        break;
      default:
        break;
    }
  }, [action]);

  return (
    <>
      <Conversation onOpenDetails={() => setDetailsDrawer(true)} />
      <ChatActionDrawer />
      <WarningModal
        open={openWarningModal}
        heading={'Warning'}
        content={'Do you want to delete this message?'}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setOpenWarningModal(false),
        }}
        primaryButton={{ text: 'Yes', onPress: onDeleteMessage }}
        onClose={() => setOpenWarningModal(false)}
      />
    </>
  );
};
