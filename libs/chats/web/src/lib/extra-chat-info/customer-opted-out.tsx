import { ChatSVGS } from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import React from 'react';
import './extra-chat-info.scss';

export const CustomerOptedOut: React.FC = () => {
  return (
    <div className="extra-chat-info opted-out">
      <img src={ChatSVGS.Unsubscribe} alt="opted-out" />
      <span className="comms-font-size-small" style={theme.fontConfig.regular}>
        Customer opted out from <b>transactional and marketing messages</b>
      </span>
    </div>
  );
};
