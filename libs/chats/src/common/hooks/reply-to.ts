import {
  dispatch,
  getSelectedMessage,
  updateSelectedMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useMemo } from 'react';
import { useGetMessageData } from '../hooks';
import { isUndefined } from 'lodash';
import { MessageEnvelope } from '@zonofi/common';

export const useGetReplyForMessage = () => {
  const { envelope } = useAppSelector(getSelectedMessage) || {};

  const { userNameColor, shortText, userName, variant } = useGetMessageData(
    envelope as MessageEnvelope
  );

  const onClose = () => {
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };

  const showReplyView = useMemo(
    () => !isUndefined(envelope) && shortText.length !== 0,
    [envelope, shortText]
  );

  return {
    showReplyView,
    closeReplyView: onClose,
    replyForText: shortText,
    markerColor: userNameColor,
    originalSender: variant === 'receiver' ? userName : 'You',
  };
};
