import React from 'react';
import { MessageActionProps } from '../../common';
import { ActionItem } from './action-item';
import './message-actions.scss';
import { colors } from '@zonofi/common';

export const MessageActions: React.FC<MessageActionProps> = ({
  actions,
  posX,
  variant,
}) => {
  return (
    actions.length > 0 && (
      <div
        className="message-actions"
        style={{
          background: colors.white,
          ...(variant === 'sender' ? { right: posX } : { left: posX }),
        }}
      >
        {actions.map((action) => (
          <ActionItem {...action} />
        ))}
      </div>
    )
  );
};
