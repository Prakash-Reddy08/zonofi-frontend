import { MessageEnvelope } from '@zonofi/seller-rtk-store';
import Pubnub from 'pubnub';

export const setMessageDelivered = (
  pubnub: Pubnub,
  message: MessageEnvelope
) => {
  const pnuuid = pubnub.getUUID();
  const msguuid = message.publisher || message.uuid;
  const isDelivered = message.actions?.['status']?.['delivered']
    ?.map(({ uuid }) => uuid)
    ?.includes(pnuuid);
  if (pnuuid !== msguuid && !isDelivered) {
    pubnub.addMessageAction(
      {
        channel: message.channel,
        messageTimetoken: message.timetoken as string,
        action: { type: 'status', value: 'delivered' },
      },
      (status, response) => {
        if (status.error) {
          console.error(response);
        }
      }
    );
  }
};
