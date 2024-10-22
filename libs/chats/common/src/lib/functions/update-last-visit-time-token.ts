import { isEmpty } from 'lodash';
import Pubnub from 'pubnub';

export const updateLastVisitTimetoken = async (
  pubnub: Pubnub,
  channel: string
) => {
  if (!isEmpty(channel))
    try {
      const response = await pubnub.objects.getMemberships({
        uuid: pubnub.getUUID(),
        filter: `channel.id == "${channel}"`,
        include: { customFields: true },
      });

      const currentMetadata = response.data[0];
      currentMetadata.custom = currentMetadata?.custom || {};
      currentMetadata.custom['last_message_time_token'] = Date.now() + '0000';

      pubnub.objects.setMemberships({
        uuid: pubnub.getUUID(),
        channels: [
          {
            id: channel,
            custom: currentMetadata.custom,
          },
        ],
      });
    } catch (error) {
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
      console.error(error);
    }
};
