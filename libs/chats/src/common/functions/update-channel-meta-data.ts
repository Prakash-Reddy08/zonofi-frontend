import {
  dispatch,
  getAllChannelsAndThreads,
  store,
  upsertChannel,
} from '@zonofi/seller-rtk-store';
import Pubnub from 'pubnub';

export const updateChannelMetaData = async (
  pubnub: Pubnub,
  channel: string,
  latestMessage: string
) => {
  try {
    const response = await pubnub.objects.getChannelMetadata({ channel });
    const customMetaData = response.data.custom || {};
    customMetaData['latestMessage'] = latestMessage;
    customMetaData['latestMessageTimeToken'] = Date.now() + '0000';
    await pubnub.objects.setChannelMetadata({
      channel,
      data: { custom: customMetaData },
    });
    dispatch(
      upsertChannel({
        [channel]: {
          latestMessage,
          latestMessageTimeToken: Date.now() + '0000',
        },
      })
    );
  } catch (error) {
    console.error(error);
    const selectedChannel = getAllChannelsAndThreads(store.getState())[channel];
    pubnub.objects.setChannelMetadata({
      channel: selectedChannel?.id,
      data: {
        name: selectedChannel?.channelName,
        description: selectedChannel?.description || '',
        custom: {
          latestMessage,
          latestMessageTimeToken: Date.now() + '0000',
        },
      },
    });
  }
};
