import { dispatch, updateUnreadMessageCount } from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { useCallback } from 'react';

export interface ChannelLastTimeMetadata {
  type: string;
  lastTimetoken: string;
}
export interface ChannelUnreadCountEntry {
  channels: string[];
  timetokens: string[];
  metadata: Record<string, ChannelLastTimeMetadata>;
}
interface UnreadMessageCount {
  type: string;
  count: number;
}
type UnreadMessageCountEntry = Record<string, UnreadMessageCount>;

export const useGetUnreadCount = () => {
  const pubnub = usePubNub();

  const fetchUnreadMessageCount = useCallback(
    async ({ channels, timetokens, metadata }: ChannelUnreadCountEntry) => {
      if (!pubnub) return;

      try {
        const response = await pubnub.messageCounts({
          channels,
          channelTimetokens: timetokens,
        });
        const unreadMessages: UnreadMessageCountEntry = {};
        Object.entries(response.channels).forEach(([ch, cnt]) => {
          unreadMessages[ch] = {
            type: metadata[ch]?.type || '',
            count: cnt,
          };
        });
        dispatch(updateUnreadMessageCount(unreadMessages));
      } catch (error) {
        console.error(error);
      }
    },
    [pubnub]
  );

  return { fetchUnreadMessageCount };
};
