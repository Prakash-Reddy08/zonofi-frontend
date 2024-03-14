import React, { useContext, useMemo } from 'react';
import './replying-to-message.scss';
import {
  dispatch,
  getReplyingToMessage,
  updateReplyingToMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';

export const ReplyingToMessage: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;
  const replyingToMessage = useAppSelector(getReplyingToMessage);
  console.log('replyingToMessage: ', replyingToMessage);

  const displayMessage = useMemo(() => {
    return replyingToMessage?.text;
  }, [replyingToMessage]);

  const onClose = () => {
    dispatch(updateReplyingToMessage(undefined));
  };

  if (
    replyingToMessage === undefined ||
    replyingToMessage?.text?.length === 0
  ) {
    return null;
  }

  return (
    <div
      className="reply-msg-root"
      style={{
        borderLeftColor: colors.zonoDigitalBlue.color,
      }}
    >
      <span
        className="reply-msg comms-font-size-regular"
        style={{ ...theme.fontConfig.regular }}
      >
        {displayMessage}
      </span>
      <COMMS_SVGS.CloseCross className="reply-msg-icon" onClick={onClose} />
    </div>
  );
};
