import {
  dispatch,
  getAllChannels,
  store,
  Media,
  upsertMessage,
  MessagePayload,
  upsertChannel,
  useAppSelector,
  getAllChannelsAndThreads,
  usePublishMessageMutation,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  updateScrollToBottom,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import { ChannelTypeEnum } from '@zonofi/shared';
import Pubnub from 'pubnub';

interface BotMessage {
  type: string;
  conversation: { id: string };
  channelId: string;
  inviteId: string;
  workspaceId: string;
  text: string;
}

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

export const usePublishMessage = (pubnub: Pubnub) => {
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
    localFiles?: Media[]
  ) => {
    const channelType = allChannels?.[channel]?.type;
    const isThread = (
      [
        ChannelTypeEnum.CUSTOMERTHREAD,
        ChannelTypeEnum.ISSUETHREAD,
        ChannelTypeEnum.THREAD,
      ] as string[]
    ).includes(channelType);

    try {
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

      if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
        await publish({
          sellerWorkspaceId: selectedPrincipal || workspaceId,
          channelId: channel,
          message: { ...message, source: 'system' },
        })
          .unwrap()
          .then(async () => {
            await updateLatestMessageInChannelMetaData(
              pubnub,
              channel,
              message.text || message.type,
              isThread
            );
          })
          .catch((error) => {
            console.error(error);
          });
      } else {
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
    message: BotMessage,
    onSuccess?: () => void
  ) => {
    const formData = new FormData();

    formData.append('activity', JSON.stringify(message));
    publishToBot({
      body: { formData, sellerWorkspaceId },
    })
      .unwrap()
      .then(() => onSuccess && onSuccess())
      .catch((e) => console.error(e));
  };

  return { publishMessage, publishBotMessage };
};
