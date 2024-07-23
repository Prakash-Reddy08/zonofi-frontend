import React from 'react';
import { chatStyles, ChatSVGS, MessageActionInterface } from '../../common';
import { theme } from '@zonofi/common';

export const ActionItem: React.FC<MessageActionInterface> = ({
  icon,
  onPress,
  title,
}) => {
  const Icon = ChatSVGS[icon];
  return (
    <div
      className="chat-flexRowAlCenterJcSpaceBetn action-item"
      onClick={onPress}
    >
      {Icon && <Icon height={20} color={theme.text.primary} />}
      <span
        className="comms-font-size-medium"
        style={chatStyles.fontSemiBold14Primary}
      >
        {title}
      </span>
    </div>
  );
};
