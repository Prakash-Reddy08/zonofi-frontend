import React, { useEffect, useMemo, useState } from 'react';
import { Tooltip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { usePubNub } from 'pubnub-react';
import _ from 'lodash';
import {
  MessageEnvelope,
  dispatch,
  getAllChannelsAndThreads,
  getSelectedPrincipalAccount,
  getUnreadMesssageCount,
  getUserData,
  getWorkspaceId,
  updateActionToastData,
  updateUnreadMessageCount,
  useAppSelector,
  useCreateIssueThreadMutation,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  ChannelTypeEnum,
  MessageType,
  MultiToastType,
  WarningModal,
  actionToastContent,
} from '@zonofi/shared';
import {
  COMMS_SVGS,
  updateMessageForThread,
} from '@zonofi/communication-components';
import { usePublishMessage } from '@zonofi/comms-helpers';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { isOwnMessage } from '@zonofi/pubnub-common';

interface MessageActionsProps {
  envelope: MessageEnvelope;
  onForwardMessage: () => void;
  onEditMessage: () => void;
  onCreateThread: () => void;
  chatBubbleWidth: number;
  onReplyMessage: () => void;
}

type MessageActionKeys =
  | 'copy'
  | 'edit'
  | 'reply'
  | 'forward'
  | 'thread'
  | 'delete';

interface MessageActionInterface {
  tooltip: string;
  icon: JSX.Element;
  condition: boolean;
}

export const MessageActions: React.FC<MessageActionsProps> = ({
  envelope,
  onForwardMessage,
  onEditMessage,
  onCreateThread,
  chatBubbleWidth,
  onReplyMessage,
}) => {
  const pubnub = usePubNub();
  const navigate = useNavigate();

  const loggedInUser = useGetLoggedInUserType();

  const { message, actions, channel, timetoken, uuid } = envelope;
  const publishFunction = usePublishMessage(pubnub);

  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;

  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[
    channel || ''
  ];
  const unReadMessagesCount =
    useAppSelector(getUnreadMesssageCount)?.[channel || '']?.count || 0;
  const userData = useAppSelector(getUserData);
  const [createIssue, response] = useCreateIssueThreadMutation();
  const selectedPrincipalId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;
  const workspaceId = useAppSelector(getWorkspaceId);

  const { type: channelType } = currentChannel || {};
  const { inviteUserType } = userData || {};
  const { text, type, _id, sId, template } = message;
  const isPrinicpalTeamMember =
    loggedInUser !== 'distributor' &&
    ['Member', 'CFA'].includes(inviteUserType);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const isOwn = isOwnMessage(sId);
  const msgThreads = Object.values(actions?.['thread'] || {});
  const ownThread =
    msgThreads.flatMap((x) => x).find((val) => isOwnMessage(val.uuid)) || false;

  const onDeleteMessage = () => {
    try {
      pubnub.addMessageAction({
        channel: channel,
        messageTimetoken: timetoken as string,
        action: { type: 'deleted', value: '.' },
      });
      pubnub.deleteMessages(
        {
          channel: channel,
          start: Number(timetoken) - 1,
          end: Number(timetoken),
        },
        () => {
          const actionsContent = actionToastContent({
            actionPerformed: 'deleted',
            entity: 'message',
            status: MultiToastType.SUCCESS,
          });
          if (unReadMessagesCount !== 0) {
            dispatch(
              updateUnreadMessageCount({
                [channel]: {
                  count: unReadMessagesCount - 1,
                },
              })
            );
          }
          setOpenWarningModal(false);
          dispatch(
            updateActionToastData({ ...actionsContent, visibility: true })
          );
        }
      );
    } catch (error) {
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.ERROR,
      });
      setOpenWarningModal(false);
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
    }
  };

  const createIssueThread = () => {
    if (loggedInUser === 'distributor')
      createIssue({
        sellerWorkspaceId: selectedPrincipalId || workspaceId,
        message: text || type,
        messageId: _id,
        channelId: channel,
      });
    else onCreateThread();
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      try {
        if (!_.isArray(response.data)) {
          const threadId = response.data.id;
          const updatedMessage = updateMessageForThread(envelope);
          publishFunction.publishMessage(threadId, updatedMessage, uuid);
          pubnub.addMessageAction({
            channel: channel,
            messageTimetoken: timetoken as string,
            action: { type: 'thread', value: threadId },
          });
        }
        navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
      } catch (e) {
        console.error(e);
      }
    }
  }, [response]);

  const requiredActions = useMemo(() => {
    const allActions: Record<MessageActionKeys, MessageActionInterface> = {
      copy: {
        tooltip: 'Copy Message',
        icon: (
          <COMMS_SVGS.CopyIcon
            onClick={() => handleCopy(editedText || text || '')}
          />
        ),
        condition:
          [MessageType.TEXT, MessageType.MEDIA].includes(type) &&
          (editedText || text)?.length !== 0,
      },
      edit: {
        tooltip: 'Edit Message',
        icon: <COMMS_SVGS.EditIcon onClick={onEditMessage} />,
        condition: isOwn && msgThreads.length === 0,
      },
      thread: {
        tooltip: 'Create Thread',
        icon: <COMMS_SVGS.ReplyArrow onClick={createIssueThread} />,
        condition:
          channelType === ChannelTypeEnum.CUSTOMERTHREAD
            ? currentChannel?.status && !ownThread
            : !ownThread,
      },
      forward: {
        tooltip: 'Forward Message',
        icon: <COMMS_SVGS.ForwardArrow onClick={onForwardMessage} />,
        condition:
          channelType === ChannelTypeEnum.CUSTOMER ||
          (channelType === ChannelTypeEnum.CUSTOMERTHREAD &&
            !_.isUndefined(template)),
      },
      reply: {
        tooltip: 'Reply',
        icon: (
          <COMMS_SVGS.ForwardArrow
            style={{ transform: 'scale(-1, 1)' }}
            onClick={onReplyMessage}
          />
        ),
        condition: true,
      },
      delete: {
        tooltip: 'Delete Message',
        icon: (
          <COMMS_SVGS.DeleteIcon
            onClick={() => {
              setOpenWarningModal(true);
            }}
          />
        ),
        condition: isOwn && msgThreads.length === 0,
      },
    };

    const channelActions: Record<ChannelTypeEnum, MessageActionKeys[]> = {
      [ChannelTypeEnum.APP]: [],
      [ChannelTypeEnum.PRINCIPAL]: ['copy', 'forward', 'thread'],
      [ChannelTypeEnum.CUSTOMER]: isPrinicpalTeamMember
        ? ['copy', 'edit', 'forward', 'thread', 'delete']
        : ['copy', 'edit', 'forward', 'delete'],
      [ChannelTypeEnum.THREAD]: [],
      [ChannelTypeEnum.CUSTOMERTHREAD]: ['copy', 'reply', 'forward', 'thread'],
      [ChannelTypeEnum.ISSUETHREAD]: [
        'copy',
        'edit',
        'reply',
        'forward',
        'delete',
      ],
      [ChannelTypeEnum.ZOAI]: [],
    };

    return (channelActions[channelType] as MessageActionKeys[]).map(
      (action) => allActions[action]
    );
  }, [
    type,
    editedText,
    text,
    isOwn,
    msgThreads.length,
    channelType,
    currentChannel?.status,
    ownThread,
    template,
    isPrinicpalTeamMember,
  ]);

  let chatActionPostionStyle = {};

  if (!isOwn) {
    chatActionPostionStyle = { left: `${50 + chatBubbleWidth - 48 - 70}px` };
  } else {
    chatActionPostionStyle = {
      right: '50px',
      transform: 'translateY(-30px)',
    };
  }

  return (
    requiredActions.length !== 0 && (
      <>
        <div
          className={`actions actions__${isOwn ? 'left' : 'right'}`}
          style={{
            position: 'absolute',
            ...chatActionPostionStyle,
          }}
        >
          {requiredActions.map(({ condition, icon, tooltip }, index) =>
            condition ? (
              <Tooltip key={index} title={tooltip}>
                {icon}
              </Tooltip>
            ) : null
          )}
        </div>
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
    )
  );
};

const handleCopy = async (text: string) => {
  navigator.clipboard.writeText(text);
};
