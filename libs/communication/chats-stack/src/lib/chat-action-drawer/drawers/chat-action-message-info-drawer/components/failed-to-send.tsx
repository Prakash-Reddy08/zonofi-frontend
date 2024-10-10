import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

export const FailedToSend: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="chat-action-message-info-failed">
      <div>
        <span
          className="comms-font-size-regular chat-action-message-info-failed-title"
          style={theme.fontConfig.semiBold}
        >
          FAILED TO SEND
        </span>
      </div>
      <span
        className="comms-font-size-regular chat-action-message-info-failed-description"
        style={theme.fontConfig.regular}
      >
        The message couldn’t be delivered due to a long network outage. Please
        click the retry option to resend it.
      </span>
    </div>
  );
};
