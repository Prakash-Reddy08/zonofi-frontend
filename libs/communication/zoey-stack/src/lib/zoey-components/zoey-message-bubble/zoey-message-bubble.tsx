import React, { useContext, useMemo } from 'react';
import './zoey-message-bubble.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ThemeContext, ZoeyMessageType } from '@zonofi/shared';

interface ZoeyMessageBubbleProps {
  message: any;
  messageType: ZoeyMessageType;
  author: 'zoey' | 'me';
}

export const ZoeyMessageBubble: React.FC<ZoeyMessageBubbleProps> = ({
  message,
  messageType,
  author,
}) => {
  const theme = useContext(ThemeContext).theme;

  const renderMessage = useMemo(() => {
    if (messageType === ZoeyMessageType.TEXT) {
      return (
        <>
          <span
            className=" comms-message-bubble-text"
            style={theme.fontConfig.regular}
          >
            {message}
          </span>
        </>
      );
    }
    return message;
  }, [messageType]);

  return (
    <div
      className={`zoey-message-bubble-root zoey-message-bubble-root-author-${author}`}
    >
      <div
        className={`zoey-message-bubble-container zoey-message-bubble-container-author-${author}`}
      >
        <div className="zoey-message-bubble-author-icon">
          {author === 'zoey' ? (
            <COMMS_SVGS.ZoeyAvatarIcon />
          ) : (
            <COMMS_SVGS.MemberIcon />
          )}
        </div>
        <div className="zoey-message-bubble">{renderMessage}</div>
      </div>
    </div>
  );
};
