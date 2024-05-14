import {
  MessageEnvelope,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import './message-item.scss';
import { usePubNub } from 'pubnub-react';
import { setMessageSeen } from '@zonofi/communication-components';
import { MessageType } from '@zonofi/shared';
import { ForwardMessage } from '../forward-message';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';
import { MessageContent } from './message-content';
import { isOwnMessage } from '@zonofi/pubnub-common';

interface MessageItemProps {
  envelope: MessageEnvelope;
  isSubMessage?: boolean;
  scrollToBottom?: () => void;
  allowActions?: boolean;
  scrollToItem?: (val: string) => void;
  addReaction?: (reaction: string, messageTimetoken: string) => void;
  removeReaction?: (
    reaction: string,
    messageTimetoken: string,
    actionTimetoken: string
  ) => void;
}

export const MessageItem: React.FC<MessageItemProps> = (props) => {
  const { envelope, scrollToItem, allowActions } = props;
  const pubnub = usePubNub();

  const [openForwardModal, setOpenForwardModal] = useState(false);
  const [addThreadMembersDrawerOpen, setAddThreadMembersDrawerOpen] =
    useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const { message, timetoken, actions } = envelope || {};

  useEffect(() => {
    setMessageSeen(pubnub, envelope, currentChannel.id);
  }, []);

  const { type, sId, _id, rFor } = message || {};

  const currentChannel = useAppSelector(getCurrentChannel);

  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  if (deleted) return null;

  // const isValidMessageType = Object.values(MessageType).includes(type);

  const isIssueThread = type === MessageType.ISSUE;
  const isOwn = !isIssueThread && isOwnMessage(sId, currentChannel);

  // if (!isValidMessageType) return <UnknownMessage />;

  // if (isInvalidData(message)) return <div>Invalid Message Data</div>;

  return (
    <>
      <div
        className={getElementClass('pn-msg', isOwn)}
        key={timetoken}
        data-key={_id}
        onClick={() => scrollToItem && scrollToItem(rFor)}
      >
        {isIssueThread && <div className="issue-thread-marker" />}
        <div className={getElementClass('message-container', isOwn)}>
          <MessageContent
            {...props}
            pubnub={pubnub}
            allowActions={!isIssueThread && allowActions}
            isEdit={isEdit}
            onCloseEdit={() => setIsEdit(false)}
            messageActionsProps={{
              setIsEdit,
              setAddThreadMembersDrawerOpen,
              setOpenForwardModal,
            }}
          />
        </div>
      </div>
      <ForwardMessage
        openModal={openForwardModal}
        onClose={() => setOpenForwardModal(false)}
        envelope={envelope}
      />
      <AddThreadMembers
        messageEnvelope={envelope}
        open={addThreadMembersDrawerOpen}
        onClose={() => {
          setAddThreadMembersDrawerOpen(false);
        }}
        displayMessage={<MessageItem envelope={envelope} />}
      />
    </>
  );
};

const getElementClass = (className: string, isOwn: boolean, isBot = false) => {
  if (isBot) {
    return `${className} ${className}__bot`;
  }
  if (isOwn) {
    return `${className} ${className}__own`;
  } else return className;
};
