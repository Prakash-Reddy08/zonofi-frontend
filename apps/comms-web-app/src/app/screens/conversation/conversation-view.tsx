import React, { useEffect, useMemo } from 'react';
import {
  ChatHeader,
  MessageInput,
  MessageList,
  ThreadFooter,
  ChatActionDrawer,
  ForwardMessage,
  AssignTeamMemberDropDown,
} from '@zonofi/communication-chats-stack';
import { isUndefined } from 'lodash';
import {
  useAppSelector,
  getSelectedMessage,
  actionToastContent,
  MultiToastType,
  updateActionToastData,
  dispatch,
  getUnreadMesssageCount,
  updateUnreadMessageCount,
  updateSelectedMessage,
  useGetLoggedInUserType,
  useUpdateThreadStateMutation,
  getCurrentChannel,
  updateThreadTabNavigationValue,
  updateCurrentChannel,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import {
  Conversation,
  deleteMessage,
  useCreateIssueThread,
  useGetCurrentChannelData,
} from '@zonofi/chats-web';
import { ALL_ROUTES, getDocumentAsync, WarningModal } from '@zonofi/shared';
import { usePubNub } from 'pubnub-react';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import { FileUploadOutput } from '@zonofi/common';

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
  const navigate = useNavigate();
  const { channelId, isActive, isMyIssue, sellerWorkspaceId } =
    useGetCurrentChannelData();
  const [updateThread] = useUpdateThreadStateMutation();

  const onUpdateThread = () => {
    updateThread({
      sellerWorkspaceId,
      channelId: channelId,
      isActive: !isActive,
    });
  };

  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const { channel } = envelope || {};
  const unReadMessagesCount =
    useAppSelector(getUnreadMesssageCount)?.[channel || '']?.count || 0;
  const loggedInUser = useGetLoggedInUserType();
  const onCloseModal = () => {
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };
  const { issueByDistributor } = useCreateIssueThread(envelope, () => {
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
    onCloseModal();
  });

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
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
      onCloseModal();
    };
    const onError = () => {
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.ERROR,
      });
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
      onCloseModal();
    };
    deleteMessage(pubnub, envelope, onSuccess, onError);
  };

  useEffect(() => {
    if (
      loggedInUser === 'distributor' &&
      action === 'issue' &&
      !isUndefined(envelope)
    ) {
      issueByDistributor();
    }
  }, [action, loggedInUser, envelope]);

  const currentChannel = useAppSelector(getCurrentChannel);
  const { id: currentChannelId, type } = currentChannel || {};
  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
  ] as string[];

  const isClosedThread =
    threadTypes.includes(type) && !currentChannel?.isActive;

  const canType = useMemo(
    () =>
      !_.isEmpty(currentChannelId) &&
      !isClosedThread &&
      !([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
        type
      ),
    [currentChannelId, isClosedThread, type]
  );
  const navigateToIssueThread = (threadId: string) => {
    dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
    dispatch(updateCurrentChannel(threadId));
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
  };

  const handleUploadMedia = async (
    onSuccess: (files: FileUploadOutput[]) => void
  ) => {
    const result = await getDocumentAsync({
      type: '*',
      multiple: true,
    });
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = result?.output;
        onSuccess(files);
      }
    }
  };

  return (
    <>
      {/* <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        {!_.isEmpty(currentChannelId) && (
          <ChatHeader setDetailsDrawer={setDetailsDrawer} />
        )}
        <MessageList addCustomerModal={addCustomerModal} />
        <MessageInput hidden={!canType} />
        {isClosedThread && <ThreadFooter />}
      </div> */}
      <Conversation
        onOpenDetails={() => setDetailsDrawer(true)}
        navigateToIssueThread={navigateToIssueThread}
        headerRightSection={
          isMyIssue ? (
            <span className="pn-header__right__action" onClick={onUpdateThread}>
              {isActive ? 'End Thread' : 'Re-open Thread'}
            </span>
          ) : type === ChannelTypeEnum.CUSTOMERTHREAD ? (
            <AssignTeamMemberDropDown />
          ) : null
        }
        handleUploadMedia={handleUploadMedia}
      />
      <ChatActionDrawer />
      <ForwardMessage
        openModal={action === 'forward'}
        onClose={onCloseModal}
        envelope={envelope}
      />
      <AddThreadMembers
        open={loggedInUser !== 'distributor' && action === 'issue'}
        onClose={onCloseModal}
        envelope={envelope}
      />
      <WarningModal
        open={action === 'delete'}
        heading={'Warning'}
        content={'Do you want to delete this message?'}
        cancelButton={{
          text: 'Cancel',
          onPress: onCloseModal,
        }}
        primaryButton={{ text: 'Yes', onPress: onDeleteMessage }}
        onClose={onCloseModal}
      />
    </>
  );
};
