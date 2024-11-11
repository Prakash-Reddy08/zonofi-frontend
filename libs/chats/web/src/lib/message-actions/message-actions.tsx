import React from 'react';
import { MessageActionProps } from '@zonofi/chats-common';
import { ActionItem } from './action-item';
import './message-actions.scss';
import { colors } from '@zonofi/common';

interface MessageActionsWebProps extends MessageActionProps {
  actionsLoading: boolean;
}

export const MessageActions: React.FC<MessageActionsWebProps> = ({
  actions,
  posX,
  variant,
  actionsLoading,
}) => {
  return (
    actions.length > 0 && (
      <div
        className="message-actions"
        style={{
          ...(actionsLoading ? { display: 'block' } : {}),
          background: colors.white,
          ...(variant === 'sender' ? { right: posX } : { left: posX }),
        }}
      >
        {actions.map((action, index) => (
          <ActionItem key={index} {...action} />
        ))}
      </div>
    )
  );
};
