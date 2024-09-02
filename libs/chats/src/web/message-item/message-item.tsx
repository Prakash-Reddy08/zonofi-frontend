import React, { useEffect, useRef, useState } from 'react';
import { MessageActions } from '../message-actions';
import {
  AvatarVariant,
  chatStyles,
  MessageItemProps,
  useGetMessageData,
  useGetTotalMessageCount,
} from '../../common';
import { MessageTemplate } from '../message-template';
import { Avatar } from '../avatar';
import './message-item.scss';
import { displayDateTime, theme } from '@zonofi/common';
import { isUndefined } from 'lodash';

const ACTION_ITEM_HEIGHT = 36;

export const MessageItemView: React.FC<MessageItemProps> = ({
  envelope,
  isAppChannel,
  navigateToIssueThread,
  scrollToItem,
}) => {
  const {
    chat: { message: msgTheme },
  } = theme;
  const ref = useRef<HTMLDivElement>(null);
  const { messageCount, getMessageCount } = useGetTotalMessageCount();

  const [isHover, setIsHover] = useState(false);

  const {
    deleted,
    variant,
    isIssue,
    msgActions,
    userId,
    userName,
    avatarVariant,
    actionsLoading,
    connectedThread,
    msgId,
  } = useGetMessageData(envelope);

  const ACTIONS_VIEW_HEIGHT = ACTION_ITEM_HEIGHT * msgActions.length;

  useEffect(() => {
    if (connectedThread) {
      const { threadId, timetoken } = connectedThread;
      getMessageCount(threadId, timetoken);
    }
  }, [connectedThread]);

  if (deleted) return null;

  return (
    <div
      className={`message-item chat-${
        variant === 'sender' ? 'flexColumnAlEnd' : 'flexColumnAlStart'
      }`}
      data-key={msgId}
    >
      <div className={`chat-flexRowAlEnd template-root ${variant}`}>
        {isIssue && (
          <div
            className="issue-marker"
            style={{ borderColor: theme.text.secondary }}
          />
        )}
        {!isIssue && variant === 'receiver' && (
          <Avatar
            id={userId}
            title={userName}
            variant={avatarVariant as AvatarVariant}
            size="mini"
          />
        )}
        <div
          className={
            ACTIONS_VIEW_HEIGHT < (ref.current?.clientHeight || 0)
              ? 'chat-flexRowAlStart'
              : 'chat-flexRowAlEnd'
          }
        >
          <MessageTemplate
            ref={ref}
            envelope={envelope}
            scrollToItem={scrollToItem}
          />
          {!isAppChannel && !isIssue && (
            <MessageActions
              posX={
                (ref.current?.clientWidth || 250) +
                (variant === 'receiver' ? 30 : 0)
              }
              actions={msgActions}
              variant={variant}
              actionsLoading={actionsLoading}
            />
          )}
        </div>
      </div>
      {!isUndefined(connectedThread) && (
        <div
          className={`view-thread view-thread-${variant}`}
          style={{
            background: msgTheme.background[variant],
            ...chatStyles.fontRegular10Secondary,
          }}
          onClick={() => navigateToIssueThread(connectedThread?.threadId || '')}
        >
          <span
            className="replyCount"
            style={chatStyles.fontSemiBold10Highlight}
          >
            {`${messageCount} replies`}
          </span>
          <span className="lastReply">
            {`Last reply ${displayDateTime(
              connectedThread?.latestMessageTimeToken || '0'
            )}`}
          </span>
          <span className="view">View Thread</span>
        </div>
      )}
    </div>
  );
};

export const MessageItem = React.memo(MessageItemView);
