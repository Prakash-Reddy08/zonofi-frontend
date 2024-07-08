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
  const replyForMessage = useAppSelector(getSelectedMessage);

  const { userNameColor, shortText, userName, variant } = useGetMessageData(
    replyForMessage as unknown as MessageEnvelope
  );

  const onClose = () => {
    dispatch(updateSelectedMessage(undefined));
  };

  const showReplyView = useMemo(
    () => !isUndefined(replyForMessage) && shortText.length !== 0,
    [replyForMessage, shortText]
  );

  return {
    showReplyView,
    closeReplyView: onClose,
    replyForText: shortText,
    markerColor: userNameColor,
    originalSender: variant === 'receiver' ? userName : 'You',
  };
};
