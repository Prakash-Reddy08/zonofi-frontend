import { ChatSVGS } from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import React from 'react';
import './extra-chat-info.scss';

export const MessageNotSent: React.FC = () => {
  return (
    <div className="extra-chat-info message-not-sent">
      <img src={ChatSVGS.MsgFailed} alt="message-failed" />
      <span className="comms-font-size-small" style={theme.fontConfig.regular}>
        Rate limit exhausted or due to compliance, we could not send the message
        for few hours
      </span>
    </div>
  );
};
