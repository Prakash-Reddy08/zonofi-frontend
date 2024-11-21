import { useEffect, useCallback, useRef } from 'react';
import {
  dispatch,
  getUserData,
  store,
  updateUnreadMessageCount,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import Pubnub from 'pubnub';

interface ChannelMetaData {
  type: string;
  lastMessageTimeToken: string;
}

interface UnreadMessageCount {
  type: string;
  count: number;
}

const BATCH_SIZE = 100;
const CHANNEL_TYPES = {
  ZO_AI: 'zo.ai',
  THREAD: 'thread',
  CHANNEL: 'channel',
} as const;

export const useGetUnreadMessageCount = (workspaceId: string) => {
  const pubnub = usePubNub();
  const uuid = getUserData(store.getState()).id;
  const nextPageTokenRef = useRef<string | undefined>(undefined);
  const abortControllerRef = useRef<AbortController | null>(null);
  const batchQueueRef = useRef<{
    channels: string[];
    timetokens: string[];
    metadata: Record<string, ChannelMetaData>;
  }>({
    channels: [],
    timetokens: [],
    metadata: {},
  });

  const processBatch = useCallback(async () => {
    const { channels, timetokens, metadata } = batchQueueRef.current;
    if (channels.length === 0) return;

    try {
      const response = await pubnub.messageCounts({
        channels,
        channelTimetokens: timetokens,
      });

      const unreadMessages: Record<string, UnreadMessageCount> = {};
      Object.entries(response.channels).forEach(([ch, cnt]) => {
        unreadMessages[ch] = {
          type: metadata[ch]?.type || '',
          count: cnt,
        };
      });

      dispatch(updateUnreadMessageCount(unreadMessages));

      // Reset batch queue
      batchQueueRef.current = {
        channels: [],
        timetokens: [],
        metadata: {},
      };
    } catch (error) {
      if (!abortControllerRef.current?.signal.aborted) {
        console.error('Error processing unread message batch:', error);
      }
    }
  }, [pubnub]);

  const addToBatchQueue = useCallback(
    (channelId: string, timetoken: string, metadata: ChannelMetaData) => {
      batchQueueRef.current.channels.push(channelId);
      batchQueueRef.current.timetokens.push(timetoken);
      batchQueueRef.current.metadata[channelId] = metadata;

      // Process batch when it reaches the size limit
      if (batchQueueRef.current.channels.length >= BATCH_SIZE) {
        processBatch();
      }
    },
    [processBatch]
  );

  const getChannelType = useCallback((channelCustom: any): string => {
    if (channelCustom?.['title'] === CHANNEL_TYPES.ZO_AI) {
      return CHANNEL_TYPES.ZO_AI;
    }
    return channelCustom?.['type']?.includes('thread')
      ? CHANNEL_TYPES.THREAD
      : CHANNEL_TYPES.CHANNEL;
  }, []);

  const createFilter = useCallback(() => {
    const exceptInbound = `channel.id != "${uuid}_inbound_v1"`;
    return `${exceptInbound} && channel.custom.title != ''`;
  }, [uuid]);

  const fetchAllMemberShips = useCallback(async () => {
    if (!pubnub) return;

    // Cancel any ongoing requests
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    try {
      let hasNextPage = true;
      nextPageTokenRef.current = undefined;
      const filter = createFilter();

      while (hasNextPage && !abortControllerRef.current.signal.aborted) {
        const response: Pubnub.ManageMembershipsResponse<
          Pubnub.ObjectCustom,
          Pubnub.ObjectCustom
        > = await pubnub.objects.getMemberships({
          uuid,
          include: { customFields: true, customChannelFields: true },
          limit: BATCH_SIZE,
          page: { next: nextPageTokenRef.current },
          filter,
        });

        if (response.status !== 200 || !response?.data?.length) {
          hasNextPage = false;
          break;
        }

        response.data.forEach((item) => {
          if (!item?.channel?.id || !item['custom']) return;

          const channelId = item.channel.id;
          const lastMessageTimeToken = String(
            item['custom']['last_message_time_token'] || '0'
          );
          const channelCustom = (item?.channel as any)?.['custom'] || {};

          addToBatchQueue(channelId, lastMessageTimeToken, {
            type: getChannelType(channelCustom),
            lastMessageTimeToken,
          });
        });

        if (response.next !== nextPageTokenRef.current) {
          nextPageTokenRef.current = response.next;
        } else {
          hasNextPage = false;
        }
      }

      // Process any remaining items in the batch
      if (batchQueueRef.current.channels.length > 0) {
        await processBatch();
      }
    } catch (error) {
      if (!abortControllerRef.current?.signal.aborted) {
        console.error('Error fetching memberships:', error);
      }
    }
  }, [
    pubnub,
    uuid,
    createFilter,
    getChannelType,
    addToBatchQueue,
    processBatch,
  ]);

  useEffect(() => {
    fetchAllMemberShips();

    return () => {
      abortControllerRef.current?.abort();
    };
  }, [fetchAllMemberShips, workspaceId]);
};
