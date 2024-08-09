import {
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import { getParsedText } from '../helpers/get-parsed-file-text';
import { v4 as uuidv4 } from 'uuid';
import React, { useCallback } from 'react';
import { useParseFile, usePublishMessage } from '@zonofi/chats-native';

export const useGetOrderProcessed = ({
  onSuccess,
  onError,
  fileSource,
  contentType,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id: channelId, customerId } = currentChannel || {};
  const { onParseFile } = useParseFile(workspaceId);
  const { publishBotMessage } = usePublishMessage();

  // const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();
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
      };
      publishBotMessage(workspaceId, activity, onSuccess, onError);
    },
    [channelId, customerId, onError, onSuccess, publishBotMessage, workspaceId]
  );

  React.useEffect(() => {
    onParseFile(fileSource, contentType, onParseFileSuccess, onError);
    // getParsedText({
    //   fileSource,
    //   contentType,
    //   sellerWorkspaceId: workspaceId,
    // })
    //   .then((parsedText) => {
    //     const formData = new FormData();
    //     console.log('currentChannel => ', currentChannel);
    //     formData.append(
    //       'activity',
    //       JSON.stringify({
    //         type: 'create',
    //         intent: 'order',
    //         conversation: { id: uuidv4() },
    //         channelId: currentChannel?.id,
    //         inviteId: currentChannel?.customerId,
    //         workspaceId: workspaceId,
    //         text: parsedText,
    //       })
    //     );
    //     postBotMessage({
    //       body: { formData, sellerWorkspaceId: workspaceId },
    //     });
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //     onError();
    //   });
  }, [fileSource, contentType]);

  // React.useEffect(() => {
  //   if (postBotMessageAPIResponse.isSuccess) {
  //     onSuccess();
  //   }
  //   if (postBotMessageAPIResponse.isError) {
  //     onError();
  //   }
  // }, [postBotMessageAPIResponse]);
};
