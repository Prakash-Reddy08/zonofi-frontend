import { MessageEnvelope } from '@zonofi/common';
import Pubnub from 'pubnub';
import { updateChannelMetaData } from './update-channel-meta-data';
import { getAllMessages, store } from '@zonofi/seller-rtk-store';

export const deleteMessage = (
  pubnub: Pubnub,
  envelope: MessageEnvelope,
  onSuccess: () => void,
  onError: () => void
) => {
  const { channel, timetoken } = envelope;
  const message = getAllMessages(store.getState())?.[channel];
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
          if (message?.slice(-1)?.[0]?.timetoken === timetoken)
            updateChannelMetaData(pubnub, channel, '');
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
