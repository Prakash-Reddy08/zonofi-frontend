import {
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import React, { useCallback } from 'react';
import { useParseFile, usePublishMessage } from '@zonofi/chats-common';

export const useGetOrderProcessed = ({
  onSuccess,
  onError,
  fileSource,
  contentType,
}) => {
  const workspaceId = getWorkspaceId(store.getState());
  const user = getUserData(store.getState());
  const { inviteId } = user || {};
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id: channelId, customerId } = currentChannel || {};
  const { onParseFile } = useParseFile(workspaceId);
  const { publishBotMessage } = usePublishMessage();

  const onParseFileSuccess = useCallback(
    (parsedText: string) => {
      const activity = {
        type: 'create',
        intent: 'order',
        conversation: { id: uuidv4() },
        channelId,
        inviteId: customerId,
        workspaceId: workspaceId,
        text: parsedText,
        sellerInviteId: inviteId,
      };
      publishBotMessage(workspaceId, activity, onSuccess, onError);
    },
    [
      channelId,
      customerId,
      onError,
      onSuccess,
      publishBotMessage,
      inviteId,
      workspaceId,
    ]
  );

  React.useEffect(() => {
    onParseFile(fileSource, contentType, onParseFileSuccess, onError);
  }, [fileSource, contentType]);
};
