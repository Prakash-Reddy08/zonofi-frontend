import { MessageType } from '@zonofi/shared';
import React from 'react';
import { Avatar } from '../avatar';
import { MessageInfo } from '../message-info';
import { MessageEnvelope } from '@zonofi/seller-rtk-store';
import { DisplayMessage } from '../display-message';

interface MessageContentProps {
  isOwn?: boolean;
  envelope: MessageEnvelope;
  isEdit: boolean;
  onCloseEdit: () => void;
}

export const MessageContent: React.FC<MessageContentProps> = ({
  envelope,
  isEdit,
  onCloseEdit,
}) => {
  const uuid = envelope.uuid || envelope.publisher || '';
  const message = envelope.message;
  const actions = envelope.actions;
  const user = message?.user;
  const userName = user?.fName;
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const receivers = actions?.['status']?.['delivered']?.map((val) => val.uuid);
  const seen = actions?.['status']?.['seen']?.map((val) => val.uuid);
  const isIssueThread = message?.type === MessageType.ISSUE;

  const isForwarded = isIssueThread
    ? message.sType === MessageType.FORWARD
    : message?.type === MessageType.FORWARD;

  const messageType = isIssueThread ? message?.sType : message?.type;

  return (
    <>
      <Avatar
        size="small"
        id={uuid}
        title={userName}
        imgUrl={user?.avatar?.contentUrl}
      />
      <div className="pn-msg__main">
        <div className="pn-msg__content">
          <MessageInfo
            userName={userName}
            timetoken={envelope.timetoken as string}
            channel={envelope.channel}
            edited={Boolean(editedText)}
            seen={seen?.length || 0}
            delivered={receivers?.length || 0}
          />
          <DisplayMessage
            messageType={messageType}
            channel={envelope.channel}
            isEdit={isEdit}
            envelope={envelope}
            onCloseEdit={onCloseEdit}
          />
        </div>
        {isForwarded && (
          <div className="pn-msg__forwarded">
            <MessageContent
              envelope={message.data as MessageEnvelope}
              isEdit={false}
              onCloseEdit={() => {}}
            />
          </div>
        )}
      </div>
    </>
  );
};
