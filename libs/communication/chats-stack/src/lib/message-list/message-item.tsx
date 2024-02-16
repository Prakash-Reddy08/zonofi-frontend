import React from 'react';
import { isEqual } from 'lodash';
import { MessageItem } from '../message-item';

export const MessageListItem = React.memo(MessageItem, (prev, next) => {
  if (prev.envelope.timetoken !== next.envelope.timetoken) return false;
  if (!isEqual(prev.envelope.actions, next.envelope.actions)) return false;

  return true;
});
