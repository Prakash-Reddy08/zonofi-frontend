import {
  ChatSVGS,
  RATE_LIMIT_EXCEEDED_MESSAGE,
} from '@zonofi/simulator-chats-common';
import { theme } from '@zonofi/simulator-common';
import React from 'react';
import './extra-chat-info.scss';

export const MessageNotSent: React.FC = () => {
  return (
    <div className="extra-chat-info message-not-sent">
      <img src={ChatSVGS.MsgFailed} alt="message-failed" />
      <span className="comms-font-size-small" style={theme.fontConfig.regular}>
        {RATE_LIMIT_EXCEEDED_MESSAGE}
      </span>
    </div>
  );
};
