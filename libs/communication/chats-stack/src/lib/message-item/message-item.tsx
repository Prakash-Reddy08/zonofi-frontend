import {
  MessageEnvelope,
  dispatch,
  getCurrentChannel,
  getCurrentChannelMessages,
  upsertMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import './message-item.scss';
import { usePubNub } from 'pubnub-react';
import { isOwnMessage } from '@zonofi/communication-components';
import { MessageType } from '@zonofi/shared';
import { ForwardMessage } from '../forward-message';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';
import { MessageContent } from './message-content';

interface MessageItemProps {
  envelope: MessageEnvelope;
  isSubMessage?: boolean;
  scrollToBottom?: () => void;
  allowActions?: boolean;
  scrollToItem?: (val: string) => void;
}

export const MessageItem: React.FC<MessageItemProps> = ({
  envelope,
  isSubMessage = false,
  scrollToBottom,
  allowActions = false,
  scrollToItem,
}) => {
  const pubnub = usePubNub();
  const [openForwardModal, setOpenForwardModal] = useState(false);
  const [addThreadMembersDrawerOpen, setAddThreadMembersDrawerOpen] =
    useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const { message, timetoken, actions } = envelope || {};
  const { type, sId, _id, rFor, poFileId } = message || {};

  const currentChannel = useAppSelector(getCurrentChannel);
  const messages = useAppSelector(
    getCurrentChannelMessages(currentChannel?.id)
  );

  useEffect(() => {
    if (poFileId) {
      const reqMsg = messages?.find(
        (m) => m.message?.data?.poFileId === poFileId
      )?.message;
      if (['👍', 'i confirm'].includes(reqMsg?.text?.toLowerCase()))
        dispatch(upsertMessage({ ...message, rFor: reqMsg?._id }));
    }
  }, [message, messages, poFileId]);

  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  if (deleted) return null;

  const isValidMessageType = Object.values(MessageType).includes(type);

  if (!isValidMessageType) return null;

  const isIssueThread = type === MessageType.ISSUE;
  const isOwn = !isIssueThread && isOwnMessage(sId, currentChannel);

  const allowMessageActions =
    allowActions && ![MessageType.ORDER, MessageType.PRICE_LIST].includes(type);

  return (
    <>
      <div
        className={getElementClass('pn-msg', isOwn)}
        key={timetoken}
        data-key={_id}
        onClick={() => scrollToItem(rFor)}
      >
        {isIssueThread && <div className="issue-thread-marker" />}
        <div className={getElementClass('message-container', isOwn)}>
          <MessageContent
            pubnub={pubnub}
            envelope={envelope}
            isSubMessage={isSubMessage}
            scrollToBottom={scrollToBottom}
            allowActions={allowMessageActions}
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
        tabSelection="customers"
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
