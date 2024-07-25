import React, { useRef } from 'react';
import { MessageActions } from '../message-actions';
import {
  AvatarVariant,
  MessageItemProps,
  useGetMessageData,
} from '../../common';
import { MessageTemplate } from '../message-template';
import { Avatar } from '../avatar';
import './message-item.scss';
import { theme } from '@zonofi/common';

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
    actionsLoading,
  } = useGetMessageData(envelope);

  if (deleted) return null;

  return (
    <div className={`chat-flexRowAlEnd template-root ${variant}`}>
      {isIssue && (
        <div
          className="issue-marker"
          style={{ borderColor: theme.text.secondary }}
        />
      )}
      <div ref={ref} className="chat-flexRowAlEnd">
        {!isIssue && variant === 'receiver' && (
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
          actionsLoading={actionsLoading}
        />
      )}
    </div>
  );
};

export const MessageItem = React.memo(MessageItemView);
