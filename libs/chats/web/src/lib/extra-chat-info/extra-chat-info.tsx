import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import './extra-chat-info.scss';

export const ExtraChatInfo: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const optedOutComponent = () => {
    return (
      <span
        className="comms-font-size-small"
        style={{ ...theme.fontConfig.regular }}
      >
        Customer opted out from <b>transactional and marketing messages</b>
      </span>
    );
  };

  const messageNotSentComponent = () => {
    return (
      <span
        className="comms-font-size-small"
        style={{ ...theme.fontConfig.regular }}
      >
        Rate limit exhausted or due to compliance we could not send the message
        for few hours
      </span>
    );
  };

  return <div className="extra-chat-info"></div>;
};
