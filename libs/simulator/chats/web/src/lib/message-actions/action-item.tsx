import React from 'react';
import {
  chatStyles,
  ChatSVGS,
  MessageActionInterface,
} from '@zonofi/simulator-chats-common';
import { theme } from '@zonofi/simulator-common';

export const ActionItem: React.FC<MessageActionInterface> = ({
  icon,
  onPress,
  title,
}) => {
  const Icon = ChatSVGS[icon];
  return (
    <div className="chat-flexRowAlCenter action-item" onClick={onPress}>
      {Icon && <Icon height={20} width={25} color={theme.text.primary} />}
      <span
        className="comms-font-size-regular"
        style={chatStyles.fontSemiBold12Primary}
      >
        {title}
      </span>
    </div>
  );
};
