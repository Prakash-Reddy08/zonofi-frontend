import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import './extra-chat-info.scss';
import { ChatSVGS } from '@zonofi/chats-common';

export const ExtraChatInfo: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const optedOutComponent = () => {
    return (
      <div className="extra-chat-info extra-chat-info-1">
        <img src={ChatSVGS.Unsubscribe} />
        <span
          className="comms-font-size-small"
          style={{ ...theme.fontConfig.regular }}
        >
          Customer opted out from <b>transactional and marketing messages</b>
        </span>
      </div>
    );
  };

  const messageNotSentComponent = () => {
    return (
      <div className="extra-chat-info extra-chat-info-2">
        <img src={ChatSVGS.MsgFailed} />
        <span
          className="comms-font-size-small"
          style={{ ...theme.fontConfig.regular }}
        >
          Rate limit exhausted or due to compliance we could not send the
          message for few hours
        </span>
      </div>
    );
  };

  // Waiting for API changes
  return null;

  return (
    <>
      {messageNotSentComponent()}
      {optedOutComponent()}
    </>
  );
};
