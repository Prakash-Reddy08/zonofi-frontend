import {
  ChatSVGS,
  CUSTOMER_OPTED_OUT_MESSAGE,
} from '@zonofi/simulator-chats-common';
import { theme } from '@zonofi/simulator-common';
import React from 'react';
import './extra-chat-info.scss';

export const CustomerOptedOut: React.FC = () => {
  const parts = CUSTOMER_OPTED_OUT_MESSAGE.split(/(\*.*?\*)/g) || [];
  return (
    <div className="extra-chat-info opted-out">
      <ChatSVGS.UnsubscribeBlack color="#ffffff" />
      <span className="comms-font-size-small" style={theme.fontConfig.regular}>
        {parts.map((part, index) =>
          part.startsWith('*') && part.endsWith('*') ? (
            <b key={index}>{part.slice(1, -1)}</b>
          ) : (
            <span key={index}>{part}</span>
          )
        )}
      </span>
    </div>
  );
};
