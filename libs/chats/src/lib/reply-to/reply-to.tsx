import React, { useMemo } from 'react';
import './reply-to.scss';
import {
  dispatch,
  getReplyingToMessage,
  updateReplyingToMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { theme, titleTruncate } from '@zonofi/common';
import { ChatSVGS } from '../assets';

export const ReplyTo: React.FC = () => {
  const replyingToMessage = useAppSelector(getReplyingToMessage);

  const displayMessage = useMemo(() => {
    return replyingToMessage?.text || _.startCase(replyingToMessage?.type);
  }, [replyingToMessage]);

  const onClose = () => {
    dispatch(updateReplyingToMessage(undefined));
  };

  // if (replyingToMessage === undefined || displayMessage?.length === 0) {
  //   return null;
  // }

  return (
    <div
      className="reply-msg-root"
      style={
        {
          // borderLeftColor: colors['lightTheme'].verdelite,
        }
      }
    >
      <span
        className="reply-msg comms-font-size-regular"
        style={{ ...theme.fontConfig.regular }}
      >
        {titleTruncate(displayMessage, 100)}
      </span>
      <ChatSVGS.Close className="reply-msg-icon" onClick={onClose} />
    </div>
  );
};
