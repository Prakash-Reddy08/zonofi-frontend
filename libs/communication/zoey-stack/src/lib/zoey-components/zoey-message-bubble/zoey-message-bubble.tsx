import React from 'react';
import './zoey-message-bubble.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface ZoeyMessageBubbleProps {
  message: string;
  author: 'zoey' | 'me';
}

export const ZoeyMessageBubble: React.FC<ZoeyMessageBubbleProps> = ({
  message,
  author,
}) => {
  return (
    <div
      className={`zoey-message-bubble-root zoey-message-bubble-root-author-${author}`}
    >
      <div
        className={`zoey-message-bubble-container zoey-message-bubble-container-author-${author}`}
      >
        <div className="zoey-message-bubble-icon">
          {author === 'zoey' ? (
            <COMMS_SVGS.ZoeyAvatarIcon />
          ) : (
            <COMMS_SVGS.MemberIcon />
          )}
        </div>
        <span className="zoey-message-bubble">{message}</span>
      </div>
    </div>
  );
};
