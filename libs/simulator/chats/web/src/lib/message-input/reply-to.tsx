import { theme } from '@zonofi/simulator-common';
import React from 'react';
import {
  ChatSVGS,
  chatStyles,
  useGetReplyForMessage,
} from '@zonofi/simulator-chats-common';
import { isUndefined } from 'lodash';

interface ReplyToProps {
  channelId?: string;
}

export const ReplyTo: React.FC<ReplyToProps> = ({
  channelId: subChannelId,
}) => {
  const {
    closeReplyView,
    markerColor,
    replyForText,
    showReplyView,
    originalSender,
    channelId,
  } = useGetReplyForMessage();

  if (!showReplyView) {
    return null;
  }

  if (!isUndefined(subChannelId) && subChannelId !== channelId) {
    return null;
  }

  return (
    <div
      className="reply-msg-root"
      style={{
        borderLeftColor: markerColor,
      }}
    >
      <div className="reply-msg">
        <div
          className="comms-font-size-regular"
          style={{ ...theme.fontConfig.semiBold, color: markerColor }}
        >
          {originalSender}
        </div>
        <div
          className="comms-font-size-regular"
          style={chatStyles.fontRegular14Secondary}
        >
          {replyForText}
        </div>
      </div>
      <ChatSVGS.Close className="reply-msg-icon" onClick={closeReplyView} />
    </div>
  );
};
