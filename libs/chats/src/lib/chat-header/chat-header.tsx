import React from 'react';
import '../styles/chat-styles.scss';
import { Avatar } from '../avatar';
import { ChatHeaderProps } from './chat-header-common';
import { chatStyles } from '../styles';
import { theme } from '@zonofi/common';

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  channelDesc,
  channelName,
}) => {
  return (
    <div className="chat-flexRowAlCenterJcSpaceBetn">
      <div className="chat-flexRowAlCenter">
        <Avatar id={''} size={'small'} title={''} variant={'user'} />
        <div>
          <div
            style={{ ...chatStyles.fontSemiBold14, color: theme.text.primary }}
          >
            {channelName}
          </div>
          <div>{channelDesc}</div>
        </div>
      </div>
    </div>
  );
};
