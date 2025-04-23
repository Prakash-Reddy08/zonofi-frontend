import {
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import React, { useCallback } from 'react';
import { useParseFile } from '@zonofi/chats-common';
import { UploadFileToBotApi } from '../helpers';

interface UseGetOrderProcessedProps {
  onSuccess?: (value?: any) => void | undefined;
  onError?: () => void;
  fileSource: string;
  contentType: string;
}

export const useGetOrderProcessed = ({
  onSuccess,
  onError,
  fileSource,
  contentType,
}: UseGetOrderProcessedProps) => {
  const workspaceId = getWorkspaceId(store.getState());
  const user = getUserData(store.getState());
  const { inviteId } = user || {};
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id: channelId, customerId, sellerWorkspaceId } = currentChannel || {};
  const { onParseFile } = useParseFile(workspaceId);

  const file = {
    fileSource: String(fileSource),
    contentType: String(contentType),
  };

  const onParseFileSuccess = useCallback(
    async (parsedText: string) => {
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
      await UploadFileToBotApi(
        String(sellerWorkspaceId) || String(workspaceId),
        file,
        activity,
        onSuccess,
        onError
      );
    },
    [channelId, customerId, onError, onSuccess, inviteId]
  );

  React.useEffect(() => {
    onParseFile(fileSource, contentType, onParseFileSuccess, onError);
  }, [fileSource, contentType]);
};
