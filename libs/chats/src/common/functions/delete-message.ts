import { MessageEnvelope } from '@zonofi/common';
import Pubnub from 'pubnub';

export const deleteMessage = (
  pubnub: Pubnub,
  envelope: MessageEnvelope,
  onSuccess: () => void,
  onError: () => void
) => {
  const { channel, timetoken } = envelope;
  try {
    pubnub.addMessageAction({
      channel: channel,
      messageTimetoken: timetoken as string,
      action: { type: 'deleted', value: '.' },
    });
    pubnub.deleteMessages(
      {
        channel: channel,
        start: Number(timetoken) - 1,
        end: Number(timetoken),
      },
      (status) => {
        if (!status.error) {
          onSuccess();
        } else {
          onError();
        }
      }
    );
  } catch (error) {
    onError();
    console.error(error);
  }
};
