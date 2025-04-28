import {
  ChannelTypeEnum,
  dispatch,
  getAllChannelsAndThreads,
  store,
  upsertChannel,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import { usePubNub } from 'pubnub-react';
import { useState } from 'react';

export const useGetTotalMessageCount = () => {
  const pubnub = usePubNub();
  const allChannnels = getAllChannelsAndThreads(store.getState());
  const [messageCount, setMessageCount] = useState(0);

  const getMessageCount = async (threadId: string, timetoken: string) => {
    const channel = allChannnels?.[threadId];
    if (
      !channel ||
      (channel?.type === ChannelTypeEnum.ISSUETHREAD &&
        isUndefined(allChannnels?.[threadId]?.totalMessageCount))
    ) {
      try {
        const response = await pubnub.messageCounts({
          channels: [threadId],
          channelTimetokens: [timetoken],
        });
        const count = response?.channels?.[threadId] || 0;
        setMessageCount(count);
        dispatch(upsertChannel({ [threadId]: { totalMessageCount: count } }));
      } catch (error) {
        console.error('Error fetching message count:', error);
      }
    } else {
      setMessageCount(channel?.totalMessageCount || 0);
    }
  };

  return { messageCount, getMessageCount };
};
