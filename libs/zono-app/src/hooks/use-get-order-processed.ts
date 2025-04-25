import React, { useCallback, useMemo } from 'react';
import {
  getCurrentChannel,
  getCustomerChannelIds,
  getUserData,
  getWorkspaceId,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import { useParseFile } from '@zonofi/chats-common';
import { UploadFileToBotApi } from '../helpers';

interface UseGetOrderProcessedProps {
  onSuccess?: (value?: any) => void;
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
  const {
    id: channelId = '',
    customerId = '',
    sellerWorkspaceId,
  } = currentChannel || {};
  const { onParseFile } = useParseFile(workspaceId);
  const customerChannelIds = useAppSelector(getCustomerChannelIds);

  const file = useMemo(
    () => ({
      fileSource: String(fileSource),
      contentType: String(contentType),
    }),
    [fileSource, contentType]
  );

  const baseActivity = useMemo(
    () => ({
      type: 'create',
      intent: 'order',
      conversation: { id: uuidv4() },
      channelId: channelId ? channelId : customerChannelIds?.id,
      inviteId: customerId ? customerId : customerChannelIds?.customerId,
      workspaceId,
      sellerInviteId: inviteId,
    }),
    [channelId, customerId]
  );

  const onParseFileSuccess = useCallback(
    async (parsedText: string) => {
      try {
        const activity = {
          ...baseActivity,
          text: parsedText,
        };
        await UploadFileToBotApi(
          String(sellerWorkspaceId || workspaceId),
          file,
          activity,
          onSuccess,
          onError
        );
      } catch (error) {
        onError?.();
      }
    },
    [baseActivity, file]
  );

  const uploadCSVFile = useCallback(async () => {
    try {
      await UploadFileToBotApi(
        String(sellerWorkspaceId || workspaceId),
        file,
        baseActivity,
        onSuccess,
        onError
      );
    } catch (error) {
      onError?.();
    }
  }, [baseActivity, file]);

  const isCSV = useMemo(
    () => ['text/csv', 'text/comma-separated-values'].includes(contentType),
    [contentType]
  );

  React.useEffect(() => {
    if (isCSV) {
      uploadCSVFile();
    } else {
      onParseFile(fileSource, contentType, onParseFileSuccess, onError);
    }
  }, [fileSource, contentType, isCSV]);
};
