import { MessageEnvelope } from '@zonofi/common';
import Pubnub from 'pubnub';
import { updateChannelMetaData } from './update-channel-meta-data';
import { getChannelMessages, store } from '@zonofi/seller-rtk-store';

export const deleteMessage = (
  pubnub: Pubnub,
  envelope: MessageEnvelope,
  onSuccess: () => void,
  onError: () => void,
) => {
  const { channel, timetoken } = envelope;
  const channelMessagesSelector = getChannelMessages(channel);
  const messages = channelMessagesSelector(store.getState());
  try {
    pubnub.addMessageAction({
      channel: channel,
      messageTimetoken: timetoken as string,
      action: { type: 'deleted', value: '.' },
    });
    pubnub.deleteMessages(
      {
        channel: channel,
        start: (Number(timetoken) - 1).toString(),
        end: String(timetoken),
      },
      (status) => {
        if (!status.error) {
          onSuccess();
          if (messages?.slice(-1)?.[0]?.timetoken === timetoken)
            updateChannelMetaData(pubnub, channel, '');
        } else {
          onError();
        }
      },
    );
  } catch (error) {
    onError();
    console.error(error);
  }
};
