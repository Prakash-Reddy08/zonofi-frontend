import { ChatSVGS, CUSTOMER_OPTED_OUT_MESSAGE } from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import React from 'react';
import './extra-chat-info.scss';

export const CustomerOptedOut: React.FC = () => {
  const parts = CUSTOMER_OPTED_OUT_MESSAGE.split(/(\*.*?\*)/g) || [];
  return (
    <div className="extra-chat-info opted-out">
      <img src={ChatSVGS.Unsubscribe} alt="opted-out" />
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
