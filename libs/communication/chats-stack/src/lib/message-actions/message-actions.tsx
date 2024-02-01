import React, { useEffect, useState } from 'react';
import './message-actions.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  MessageEnvelope,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateCurrentChannel,
  upsertMessage,
  upsertThread,
  useAppSelector,
  useCreateIssueThreadMutation,
} from '@zonofi/seller-rtk-store';
import { ForwardMessage } from '../forward-message';
import { usePubNub } from 'pubnub-react';
import { ALL_ROUTES, ChannelType, MessageType } from '@zonofi/shared';
import { WarningModal } from '@zonofi/comms-channels-stack';
import { Tooltip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';

interface MessageActionsProps {
  envelope: MessageEnvelope;
  isOwn: boolean;
  onEditMessage?: () => void;
  setAddThreadMembersDrawerOpen: (val: boolean) => void;
}

export const MessageActions: React.FC<MessageActionsProps> = ({
  envelope,
  isOwn,
  onEditMessage,
  setAddThreadMembersDrawerOpen,
}) => {
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const navigate = useNavigate();
  const pubnub = usePubNub();
  const { message, actions } = envelope;
  const handleCopy = async (text: string) => {
    navigator.clipboard.writeText(text);
  };
  const onDeleteMessage = () =>
    pubnub.addMessageAction({
      channel: envelope.channel,
      messageTimetoken: envelope.timetoken as string,
      action: { type: 'deleted', value: '.' },
    });

  const channel = useAppSelector(getCurrentChannel);
  const [openForwardModal, setOpenForwardModal] = useState(false);
  const [createIssue, response] = useCreateIssueThreadMutation();
  const selectedPrincipalId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;
  const workspaceId = useAppSelector(getWorkspaceId);

  const createIssueThread = () => {
    createIssue({
      sellerWorkspaceId: selectedPrincipalId || workspaceId,
      message: message.text || message.type,
      messageId: message._id,
      channelId: envelope.channel,
    });
  };

  useEffect(() => {
    try {
      if (response.isSuccess && response.data) {
        if (!_.isArray(response.data)) {
          const threadId = response.data.id;
          pubnub.addMessageAction({
            channel: envelope.channel,
            messageTimetoken: envelope.timetoken as string,
            action: { type: 'thread', value: threadId },
          });
          pubnub.publish({
            channel: threadId,
            message: {
              ...message,
              sType: message.type,
              type: MessageType.ISSUE,
            },
          });
          dispatch(
            upsertThread({
              [threadId]: {
                latestMessage: message.text || message.type,
                latestMessageTimeToken: Date.now() + '0000',
              },
            })
          );
          dispatch(
            upsertMessage({
              currentChannel: threadId,
              message: {
                ...message,
                sType: message.type,
                type: MessageType.ISSUE,
              },
              timetoken: Date.now() + '0000',
              publisher: pubnub.getUUID(),
            })
          );
        }
        if (channel.type === 'principal') {
          navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
          dispatch(updateCurrentChannel(''));
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, [response]);

  const msgActions: { [key in ChannelType]: JSX.Element } = {
    principal: (
      <div className="pn-msg__actions">
        <Tooltip title={'Copy Message'}>
          <COMMS_SVGS.CopyIcon onClick={() => handleCopy(message.text || '')} />
        </Tooltip>
        <Tooltip title={'Create Thread'}>
          <COMMS_SVGS.ReplyArrow onClick={createIssueThread} />
        </Tooltip>
        {/* <COMMS_SVGS.ForwardArrow onClick={() => setOpenForwardModal(true)} /> */}
      </div>
    ),
    customer: (
      <div className="pn-msg__actions">
        {isOwn && (
          <Tooltip title={'Edit Message'}>
            <COMMS_SVGS.EditIcon onClick={onEditMessage} />
          </Tooltip>
        )}
        <Tooltip title={'Copy Message'}>
          <COMMS_SVGS.CopyIcon onClick={() => handleCopy(message.text || '')} />
        </Tooltip>
        {/* <COMMS_SVGS.ShareIcon /> */}
        <Tooltip title={'Create Thread'}>
          <COMMS_SVGS.ReplyArrow
            onClick={() => {
              // createIssueThread();
              setAddThreadMembersDrawerOpen(true);
            }}
          />
        </Tooltip>
        <Tooltip title={'Forward Message'}>
          <COMMS_SVGS.ForwardArrow onClick={() => setOpenForwardModal(true)} />
        </Tooltip>
        {isOwn && !actions?.['thread'] && (
          <Tooltip title={'Delete Message'}>
            <COMMS_SVGS.DeleteIcon
              onClick={() => {
                setOpenWarningModal(true);
              }}
            />
          </Tooltip>
        )}
        {/* {reactionsPicker && message?.type !== 'welcome' ? (
            <div
              className="pn-msg__reactions-toggle"
              title="Add a reaction"
              onClick={(e) => {
                emojiPickerShown && reactingToMessage === envelope.timetoken
                  ? setEmojiPickerShown(false)
                  : handleOpenReactions(e, envelope.timetoken);
              }}
            >
              <COMMS_SVGS.EmojiIcon />
            </div>
          ) : null} */}
        <WarningModal
          open={openWarningModal}
          heading={'Warning'}
          content={'Do you want to delete this message?'}
          cancelButton={{
            text: 'Cancel',
            onPress: () => setOpenWarningModal(false),
          }}
          onClose={() => setOpenWarningModal(false)}
          primaryButton={{
            text: 'Yes',
            onPress: onDeleteMessage,
          }}
          primaryButtonColors={['#C93532', '#C93532']}
        />
      </div>
    ),
    app: null,
  };

  return (
    <>
      {msgActions[channel?.type]}
      <ForwardMessage
        openModal={openForwardModal}
        onClose={() => setOpenForwardModal(false)}
        envelope={envelope}
      />
    </>
  );
};
