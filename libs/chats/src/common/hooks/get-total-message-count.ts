import { usePubNub } from 'pubnub-react';
import { useState } from 'react';

export const useGetTotalMessageCount = () => {
  const pubnub = usePubNub();
  const [messageCount, setMessageCount] = useState(0);

  const getMessageCount = async (threadId: string, timetoken: string) => {
    try {
      const response = await pubnub.messageCounts({
        channels: [threadId],
        channelTimetokens: [timetoken],
      });
      setMessageCount(response?.channels?.[threadId] || 0);
    } catch (error) {
      console.error('Error fetching message count:', error);
    }
  };

  return { messageCount, getMessageCount };
};
