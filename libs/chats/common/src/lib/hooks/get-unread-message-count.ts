import { useEffect, useCallback, useRef } from 'react';
import {
  dispatch,
  getUserData,
  store,
  updateUnreadMessageCount,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';

interface ChannelMetaData {
  type: string;
  lastMessageTimeToken: string;
}

interface UnreadMessageCount {
  type: string;
  count: number;
}

export const useGetUnreadMessageCount = (workspaceId: string) => {
  const pubnub = usePubNub();
  const uuid = getUserData(store.getState()).id;
  const nextPageTokenRef = useRef<string | undefined>(undefined);

  const fetchUnreadMessages = useCallback(
    async (
      channels: string[],
      timetokens: string[],
      channelMetadata: Record<string, ChannelMetaData>
    ) => {
      try {
        const response = await pubnub.messageCounts({
          channels: channels,
          channelTimetokens: timetokens,
        });

        const unreadMessages: Record<string, UnreadMessageCount> = {};
        Object.entries(response.channels).forEach(([ch, cnt]) => {
          unreadMessages[ch] = {
            type: channelMetadata[ch]?.type || '',
            count: cnt,
          };
        });

        dispatch(updateUnreadMessageCount(unreadMessages));
      } catch (error) {
        console.error('Error fetching unread message count:', error);
      }
    },
    [pubnub, dispatch, updateUnreadMessageCount]
  );

  const fetchAllMemberShips = useCallback(async () => {
    try {
      let hasNextPage = true;
      const exceptInbound = `channel.id != "${uuid}_inbound_v1"`;
      const filter = `${
        workspaceId ? `custom.sid == "${workspaceId}" && ` : ''
      }${exceptInbound} && channel.custom.title != ''`;

      while (hasNextPage) {
        const response = await pubnub.objects.getMemberships({
          uuid: uuid,
          include: { customFields: true, customChannelFields: true },
          limit: 100,
          page: { next: nextPageTokenRef.current },
          filter: filter,
        });

        if (response.status === 200 && response?.data?.length > 0) {
          const channelMetadata: Record<string, ChannelMetaData> = {};
          const channels: string[] = [];
          const timetokens: string[] = [];

          response.data.forEach((item) => {
            if (item?.channel?.id && item['custom']) {
              const channelId = item.channel.id;
              const lastMessageTimeToken = String(
                item['custom']['last_message_time_token'] || '0'
              );
              const channelCustom = (item?.channel as any)?.['custom'] || {};
              const channelType =
                channelCustom['title'] === 'zo.ai'
                  ? 'zo.ai'
                  : channelCustom['type'].includes('thread')
                  ? 'thread'
                  : 'channel';

              channels.push(channelId);
              timetokens.push(lastMessageTimeToken);
              channelMetadata[channelId] = {
                type: channelType,
                lastMessageTimeToken: lastMessageTimeToken,
              };
            }
          });

          // Fetch unread messages after all channels in the current page are processed
          await fetchUnreadMessages(channels, timetokens, channelMetadata);

          // Check for next page
          if (response.next !== nextPageTokenRef.current) {
            nextPageTokenRef.current = response.next;
          } else {
            hasNextPage = false;
          }
        } else {
          hasNextPage = false;
        }
      }
    } catch (error) {
      console.error('Error fetching channel metadata:', error);
    }
  }, [uuid, workspaceId, pubnub, fetchUnreadMessages]);

  useEffect(() => {
    if (pubnub) {
      nextPageTokenRef.current = undefined;
      fetchAllMemberShips();
    }
  }, [fetchAllMemberShips, pubnub, workspaceId]);
};
