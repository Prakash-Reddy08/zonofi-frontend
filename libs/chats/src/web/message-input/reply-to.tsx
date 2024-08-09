import { theme } from '@zonofi/common';
import React from 'react';
import { ChatSVGS, chatStyles, useGetReplyForMessage } from '../../common';

export const ReplyTo: React.FC = () => {
  const {
    closeReplyView,
    markerColor,
    replyForText,
    showReplyView,
    originalSender,
  } = useGetReplyForMessage();

  if (!showReplyView) {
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
