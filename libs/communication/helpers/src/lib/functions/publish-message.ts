import {
  dispatch,
  getAllChannels,
  store,
  Media,
  upsertMessage,
  MessagePayload,
  upsertChannel,
} from '@zonofi/seller-rtk-store';
import Pubnub from 'pubnub';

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
            channelType: 'TH',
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

export const publishMessage = async (
  pubnub: Pubnub,
  channel: string,
  message: MessagePayload,
  uuid: string,
  isThread: boolean,
  localFiles?: Media[]
) => {
  try {
    dispatch(
      upsertMessage({
        channel,
        message: { ...message, media: localFiles ? localFiles : message.media },
        timetoken: Date.now() + '0000',
        publisher: uuid,
      })
    );
    pubnub.publish({ channel, message }, async function () {
      await updateLatestMessageInChannelMetaData(
        pubnub,
        channel,
        message.text || message.type,
        isThread
      );
    });
  } catch (error) {
    console.error(error);
  }
};
