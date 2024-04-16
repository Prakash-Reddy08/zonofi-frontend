import React, { useContext, useMemo } from 'react';
import './zoey-message-bubble.scss';
import { COMMS_SVGS, isOwnMessage } from '@zonofi/communication-components';
import { MessageType, ThemeContext } from '@zonofi/shared';
import { MessagePayload } from '@zonofi/seller-rtk-store';
import { ZoeyReminderCard } from '../zoey-reminder-card/zoey-reminder-card';
import _ from 'lodash';

interface ZoeyMessageBubbleProps {
  message: MessagePayload;
}

export const ZoeyMessageBubble: React.FC<ZoeyMessageBubbleProps> = ({
  message,
}) => {
  const theme = useContext(ThemeContext).theme;

  const { type: messageType, sId, text, data } = message;

  const author = isOwnMessage(sId) ? 'me' : 'zoey';

  const renderMessage = useMemo(() => {
    if (
      [MessageType.ZOEY_INVOICE_REPORT, MessageType.ZOEY_ORDER_REPORT].includes(
        messageType
      )
    ) {
      return (
        <ZoeyReminderCard
          type={messageType}
          messageText={text || ''}
          data={data}
        />
      );
    }
    return (
      <div
        className="comms-message-bubble-text"
        style={theme.fontConfig.regular}
      >
        {text}
      </div>
    );
  }, [message]);

  if (_.isUndefined(text) || _.isEmpty(text)) return null;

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
