import React, { useContext, useMemo } from 'react';
import './replying-to-message.scss';
import {
  dispatch,
  getSelectedMessage,
  updateSelectedMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import _ from 'lodash';
import { titleTruncate } from '@zonofi/common';

export const ReplyingToMessage: React.FC = () => {
  const theme = useContext(ThemeContext).theme;
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const replyingToMessage = envelope?.message;

  const displayMessage = useMemo(() => {
    return replyingToMessage?.text || _.startCase(replyingToMessage?.type);
  }, [replyingToMessage]);

  const onClose = () => {
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };

  if (
    (action !== 'reply' && replyingToMessage === undefined) ||
    displayMessage?.length === 0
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
        {titleTruncate(displayMessage, 100)}
      </span>
      <COMMS_SVGS.CloseCross className="reply-msg-icon" onClick={onClose} />
    </div>
  );
};
