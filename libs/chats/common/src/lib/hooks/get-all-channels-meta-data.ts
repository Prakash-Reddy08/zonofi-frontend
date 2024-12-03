import { useCallback, useRef, useEffect, useMemo } from 'react';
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

export const useGetAllChannelsMetaData = (workspaceIds: string[]) => {
  const pubnub = usePubNub();
  const user = getUserData(store.getState());
  const uuid = user.id;
  const nextPageTokenRef = useRef<string | undefined>(undefined);
  const abortControllerRef = useRef<AbortController | null>(null);
  const batchQueueRef = useRef<Record<string, Partial<ChannelDetails>>>({});

  const loggedInUserType = useGetLoggedInUserType();
  const isDistributor = loggedInUserType === 'distributor';

  // Memoized filter creation
  const filter = useMemo(() => {
    // const filterWorkspaceId = workspaceIds
    //   .map((wId) => `custom.sid == "${wId}"`)
    //   .join(' || ');
    const filterType = `channel.custom.type LIKE "*thread" && channel.custom.title != ""`;
    return `(${filterType}) || channel.custom.title == "zo.ai"`;
  }, []);

  // Process channel data
  const processChannelData = useCallback(
    (channel: any, customSid: string) => {
      if (!channel?.id || !channel?.['custom']) return;

      const channelCustom = {
        ...channel?.['custom'],
        id: channel.id,
        sellerWorkspaceId: customSid,
        latestMessageTimeToken:
          channel?.['custom']?.latestMessageTimeToken ||
          new Date(channel?.updated).getTime().toString() + '0000',
      } as ChannelMetaData;

      const channelId = channel.id;
      const channelMetadata = formatChannelMetaData(
        channelCustom,
        isDistributor
      );
      batchQueueRef.current[channelId] = channelMetadata;
    },
    [isDistributor]
  );

  const fetchMetaData = useCallback(async () => {
    if (!pubnub) return;

    // Cancel any ongoing requests
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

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
            totalCount: true,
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

        response.data.forEach((item) => {
          processChannelData(item.channel, item?.custom?.['sid'] as string);
        });
        // Process batch after collecting all channels from current page
        if (Object.keys(batchQueueRef.current).length !== 0) {
          dispatch(upsertChannel(batchQueueRef.current));
          batchQueueRef.current = {};
        }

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
  }, [pubnub, uuid, filter, processChannelData]);

  useEffect(() => {
    if (workspaceIds.length) fetchMetaData();

    return () => {
      abortControllerRef.current?.abort();
    };
  }, [fetchMetaData, workspaceIds.length]);
};
