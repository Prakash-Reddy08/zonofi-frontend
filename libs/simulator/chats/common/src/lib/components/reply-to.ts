import {
  dispatch,
  getSelectedMessage,
  updateSelectedMessage,
  useAppSelector,
} from '@zonofi/simulator-store';
import { useMemo } from 'react';
import { useGetMessageData } from '../hooks';
import { isUndefined } from 'lodash';
import { WidgetMessageEnvelope } from '@zonofi/simulator-common';

export const useGetReplyForMessage = () => {
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};

  const { userNameColor, shortText, userName, variant } = useGetMessageData(
    envelope as WidgetMessageEnvelope
  );

  const onClose = () => {
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };

  const showReplyView = useMemo(
    () =>
      action === 'reply' && !isUndefined(envelope) && shortText.length !== 0,
    [action, envelope, shortText.length]
  );

  return {
    showReplyView,
    closeReplyView: onClose,
    replyForText: shortText,
    markerColor: userNameColor,
    originalSender: variant === 'receiver' ? userName : 'You',
    channelId: envelope?.channel,
  };
};
