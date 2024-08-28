import { MessageEnvelope } from '@zonofi/common';
import Pubnub from 'pubnub';

export const setMessageSeen = async (
  pubnub: Pubnub,
  message: MessageEnvelope,
  currentChannel: string
) => {
  const pnuuid = pubnub.getUUID();
  const msguuid = message.publisher || message.uuid;
  const isDelivered = message.actions?.['status']?.['delivered']
    ?.map(({ uuid }) => uuid)
    ?.includes(pnuuid);

  const isSeen = message.actions?.['status']?.['seen']
    ?.map(({ uuid }) => uuid)
    ?.includes(pnuuid);
  if (
    pnuuid !== msguuid &&
    isDelivered &&
    !isSeen &&
    currentChannel === message.channel
  ) {
    pubnub.addMessageAction(
      {
        channel: message.channel,
        messageTimetoken: message.timetoken as string,
        action: { type: 'status', value: 'seen' },
      },
      (status, response) => {
        if (status.error) {
          console.error(response);
        }
      }
    );
  }
};
