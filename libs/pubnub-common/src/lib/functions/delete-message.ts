import { MessageEnvelope } from '@zonofi/common';
import {
  getUnreadMesssageCount,
  dispatch,
  updateUnreadMessageCount,
  store,
} from '@zonofi/seller-rtk-store';
import Pubnub from 'pubnub';

export const deleteMessage = (
  pubnub: Pubnub,
  envelope: MessageEnvelope,
  onSuccess: () => void,
  onError: () => void
) => {
  const { channel, timetoken } = envelope;
  const unReadMessagesCount =
    getUnreadMesssageCount(store.getState())?.[channel || '']?.count || 0;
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
          if (unReadMessagesCount !== 0) {
            dispatch(
              updateUnreadMessageCount({
                [channel]: {
                  count: unReadMessagesCount - 1,
                },
              })
            );
          }
          onSuccess();
        }
      }
    );
  } catch (error) {
    onError();
    console.error(error);
  }
};
