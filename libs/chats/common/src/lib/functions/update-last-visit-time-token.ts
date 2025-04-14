import { getChannelById, store } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import Pubnub from 'pubnub';

export const updateLastVisitTimetoken = async (
  pubnub: Pubnub,
  channel: string
) => {
  const channelData = getChannelById(channel)(store.getState());

  if (!isEmpty(channel) && channelData)
    try {
      pubnub.objects.setMemberships({
        uuid: pubnub.getUUID(),
        channels: [
          {
            id: channel,
            custom: {
              last_message_time_token: Date.now() + '0000',
            },
          },
        ],
      });
    } catch (error) {
      console.error(error);
    }
};
