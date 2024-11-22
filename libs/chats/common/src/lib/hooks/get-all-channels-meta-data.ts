import { useCallback, useRef, useEffect } from 'react';
import {
  ChannelDetails,
  getUserData,
  store,
  useGetLoggedInUserType,
  dispatch,
  upsertChannel,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { formatChannelMetaData } from '../functions';
import { ChannelMetaData } from '../types';
import Pubnub from 'pubnub';

const BATCH_SIZE = 100;
const DEBOUNCE_DELAY = 500;

export const useGetAllChannelsMetaData = (workspaceIds: string[]) => {
  const pubnub = usePubNub();
  const user = getUserData(store.getState());
  const uuid = user.id;
  const nextPageTokenRef = useRef<string | undefined>(undefined);
  const abortControllerRef = useRef<AbortController | null>(null);
  const batchQueueRef = useRef<Record<string, Partial<ChannelDetails>>>({});
  const debounceTimerRef = useRef<NodeJS.Timeout>();

  const loggedInUserType = useGetLoggedInUserType();
  const isDistributor = loggedInUserType === 'distributor';

  // Memoized filter creation
  const createFilter = useCallback(
    (workspaceIds: string[]) => {
      const exceptInbound = `channel.id != "${uuid}_inbound_v1"`;
      const filterId = workspaceIds
        .map((wId) => `custom.sid == "${wId}"`)
        .join(' || ');
      const filterType = `channel.custom.type LIKE "*thread" && channel.custom.title != "" && ${exceptInbound}`;

      return `(${filterId}) && (${filterType}) || channel.custom.title == "zo.ai"`;
    },
    [uuid]
  );

  // Batch process channel metadata
  const processBatch = useCallback(() => {
    if (Object.keys(batchQueueRef.current).length > 0) {
      dispatch(upsertChannel(batchQueueRef.current));
      batchQueueRef.current = {};
    }
  }, []);

  // Add to batch queue with debounced processing
  const addToBatchQueue = useCallback(
    (channelData: Record<string, Partial<ChannelDetails>>) => {
      batchQueueRef.current = {
        ...batchQueueRef.current,
        ...channelData,
      };

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(processBatch, DEBOUNCE_DELAY);
    },
    [processBatch]
  );

  // Process channel data
  const processChannelData = useCallback(
    (channel: any, customSid?: string): Partial<ChannelDetails> | null => {
      if (!channel?.id || !channel?.['custom']) return null;

      const channelCustom = {
        ...channel?.['custom'],
        id: channel.id,
        sellerWorkspaceId: customSid || '',
        latestMessageTimeToken:
          channel?.['custom']?.latestMessageTimeToken ||
          new Date(channel?.updated).getTime().toString() + '0000',
      } as ChannelMetaData;

      return formatChannelMetaData(channelCustom, isDistributor);
    },
    [isDistributor]
  );

  const fetchMetaData = useCallback(async () => {
    if (!pubnub) return;

    // Cancel any ongoing requests
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    const filter = createFilter(workspaceIds);
    let hasNextPage = true;
    nextPageTokenRef.current = undefined;

    try {
      while (hasNextPage && !abortControllerRef.current.signal.aborted) {
        const response: Pubnub.ManageMembershipsResponse<
          Pubnub.ObjectCustom,
          Pubnub.ObjectCustom
        > = await pubnub.objects.getMemberships({
          uuid,
          include: {
            customFields: true,
            channelFields: true,
            customChannelFields: true,
          },
          limit: BATCH_SIZE,
          page: { next: nextPageTokenRef.current },
          sort: { 'channel.updated': 'desc' },
          filter,
        });

        if (response.status !== 200 || !response?.data?.length) {
          hasNextPage = false;
          break;
        }

        const channelMetadata: Record<string, Partial<ChannelDetails>> = {};

        response.data.forEach((item) => {
          const processedChannel = processChannelData(
            item.channel,
            item?.custom?.['sid'] as string
          );
          if (processedChannel) {
            channelMetadata[item.channel.id] = processedChannel;
          }
        });

        addToBatchQueue(channelMetadata);

        if (response.next !== nextPageTokenRef.current) {
          nextPageTokenRef.current = response.next;
        } else {
          hasNextPage = false;
        }
      }
    } catch (error) {
      if (!abortControllerRef.current.signal.aborted) {
        console.error('Error fetching channel metadata:', error);
      }
    }
  }, [
    pubnub,
    uuid,
    workspaceIds,
    createFilter,
    processChannelData,
    addToBatchQueue,
  ]);

  useEffect(() => {
    fetchMetaData();

    return () => {
      abortControllerRef.current?.abort();
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [fetchMetaData]);
};
