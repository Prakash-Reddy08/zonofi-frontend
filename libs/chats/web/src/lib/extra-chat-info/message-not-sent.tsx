import { ChatSVGS } from '@zonofi/chats-common';
import { Strings, theme } from '@zonofi/common';
import React from 'react';
import './extra-chat-info.scss';

export const MessageNotSent: React.FC = () => {
  return (
    <div className="extra-chat-info message-not-sent">
      <img src={ChatSVGS.MsgFailed} alt="message-failed" />
      <span className="comms-font-size-small" style={theme.fontConfig.regular}>
        {Strings.RATE_LIMIT_EXCEEDED_MESSAGE}
      </span>
    </div>
  );
};
