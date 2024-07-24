import React, { useRef } from 'react';
import { MessageActions } from '../message-actions';
import {
  AvatarVariant,
  MessageItemProps,
  useGetMessageData,
} from '../../common';
import { MessageTemplate } from '../message-template';
import { Avatar } from '../avatar';

export const MessageItemView: React.FC<MessageItemProps> = ({
  envelope,
  isAppChannel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const {
    deleted,
    variant,
    isIssue,
    msgActions,
    userId,
    userName,
    avatarVariant,
  } = useGetMessageData(envelope);

  if (deleted) return null;

  return (
    <div className={`chat-flexRowAlEnd template-root ${variant}`}>
      <div ref={ref} className="chat-flexRowAlEnd">
        {variant === 'receiver' && (
          <Avatar
            id={userId}
            title={userName}
            variant={avatarVariant as AvatarVariant}
            size="mini"
          />
        )}
        <MessageTemplate envelope={envelope} />
      </div>
      {!isAppChannel && !isIssue && (
        <MessageActions
          posX={ref.current?.clientWidth || 250}
          actions={msgActions}
          variant={variant}
        />
      )}
    </div>
  );
};

export const MessageItem = React.memo(MessageItemView);
