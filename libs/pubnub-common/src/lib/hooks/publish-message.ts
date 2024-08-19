import { Media, MessagePayload } from '@zonofi/common';
import {
  dispatch,
  getAllChannels,
  store,
  upsertMessage,
  upsertChannel,
  useAppSelector,
  getAllChannelsAndThreads,
  usePublishMessageMutation,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  updateScrollToBottom,
  usePublishToBotMutation,
  ChannelTypeEnum,
  PublishMessagePayload,
} from '@zonofi/seller-rtk-store';
import Pubnub from 'pubnub';
import { usePubNub } from 'pubnub-react';

const updateLatestMessageInChannelMetaData = async (
  pubnub: Pubnub,
  channelId: string,
  message: string,
  isThread: boolean
) => {
  try {
    const response = await pubnub.objects.getChannelMetadata({
      channel: channelId,
    });

    const currentMetadata = response.data as any;

    currentMetadata.custom = currentMetadata.custom || {};
    currentMetadata.custom['latestMessage'] = message;
    currentMetadata.custom['latestMessageTimeToken'] = Date.now() + '0000';

    await pubnub.objects.setChannelMetadata({
      channel: channelId,
      data: currentMetadata,
    });

    if (isThread) {
      dispatch(
        upsertChannel({
          [channelId]: {
            latestMessage: message,
            latestMessageTimeToken: Date.now() + '0000',
          },
        })
      );
    }
  } catch (error) {
    const selectedChannel = getAllChannels(store.getState())[channelId];
    pubnub.objects.setChannelMetadata({
      channel: selectedChannel?.id,
      data: {
        name: selectedChannel?.channelName,
        description: selectedChannel?.description || '',
        custom: {
          latestMessage: message,
          latestMessageTimeToken: Date.now() + '0000',
        },
      },
    });
  }
};

export const usePublishMessage = () => {
  const pubnub = usePubNub();
  const allChannels = useAppSelector(getAllChannelsAndThreads);
  const [publish] = usePublishMessageMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;
  const [publishToBot] = usePublishToBotMutation();

  const publishMessage = async (
    channel: string,
    message: MessagePayload,
    uuid: string,
    inviteIds?: string[],
    localFiles?: Media[]
  ) => {
    const channelType = allChannels?.[channel]?.type;
    const isThread = channelType?.includes('TH');

    try {
      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD || !isThread) {
        const payload: PublishMessagePayload = {
          sellerWorkspaceId: selectedPrincipal || workspaceId,
          message: { ...message, source: 'system' },
        };
        if (inviteIds?.length) payload.inviteIds = inviteIds;
        else payload.channelId = channel;
        // await publish(payload)
        //   .unwrap()
        //   .then(async () => {
        //     if (channelType !== ChannelTypeEnum.CUSTOMERTHREAD) {
        //       await updateLatestMessageInChannelMetaData(
        //         pubnub,
        //         channel,
        //         message.text || message.type,
        //         isThread
        //       );
        //     }
        //   })
        //   .catch((error) => {
        //     console.error(error);
        //   });
      } else {
        dispatch(
          upsertMessage({
            channel,
            message: {
              ...message,
              media: localFiles ? localFiles : message.media,
            },
            timetoken: Date.now() + '0000',
            publisher: uuid,
          })
        );
        pubnub.publish({ channel, message }, async function (status) {
          if (!status.error) {
            await updateLatestMessageInChannelMetaData(
              pubnub,
              channel,
              message.text || message.type,
              isThread
            );
          }
        });
      }
      dispatch(updateScrollToBottom(true));
    } catch (error) {
      console.error(error);
    }
  };

  const publishBotMessage = async (
    sellerWorkspaceId: string,
    message: any,
    onSuccess?: () => void,
    onError?: () => void
  ) => {
    const formData = new FormData();

    formData.append('activity', JSON.stringify(message));
    publishToBot({
      body: { formData, sellerWorkspaceId },
    })
      .unwrap()
      .then(() => onSuccess && onSuccess())
      .catch(() => onError && onError());
  };

  return { publishMessage, publishBotMessage };
};
