import {
  ChannelDetails,
  dispatch,
  getUserId,
  getWorkspace,
  store,
  updateGreaterThanChannelsFetchedForNotFoundChannel,
  updateLessThanChannelsFetchedForNotFoundChannel,
  updateUnreadMessageCount,
  upsertChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useCallback, useMemo, useRef } from 'react';
import { ChannelCustomType, ChannelMetaData } from '../types';
import { formatChannelMetaData } from '../functions';
import { usePubNub } from 'pubnub-react';
import Pubnub from 'pubnub';

const BATCH_SIZE = 15;
type ChannelDataEntry = Record<string, Partial<ChannelDetails>>;
interface ChannelLastTimeMetadata {
  type: string;
  lastTimetoken: string;
}
interface ChannelUnreadCountEntry {
  channels: string[];
  timetokens: string[];
  metadata: Record<string, ChannelLastTimeMetadata>;
}
interface UnreadMessageCount {
  type: string;
  count: number;
}
type UnreadMessageCountEntry = Record<string, UnreadMessageCount>;
type NextPageToken = Record<ChannelCustomType, string | undefined>;
type HasNextPage = Record<ChannelCustomType, boolean>;

export const useGetPaginatedThreadsList = (type: ChannelCustomType) => {
  const pubnub = usePubNub();
  const uuid = getUserId(store.getState());
  const workspace = useAppSelector(getWorkspace);
  const sIds: string[] = useMemo(() => {
    const principals = workspace.principal?.map(({ id }) => id) || [];
    return [workspace.id, ...principals];
  }, [workspace.id, workspace.principal]);

  const nextPageTokenRef = useRef<NextPageToken>(
    Object.fromEntries(
      Object.values(ChannelCustomType).map((x) => [x, undefined])
    ) as NextPageToken
  );
  const hasNextPageRef = useRef<HasNextPage>(
    Object.fromEntries(
      Object.values(ChannelCustomType).map((x) => [x, true])
    ) as HasNextPage
  );
  const channelDataRef = useRef<ChannelDataEntry>({});
  const unreadCountInputDataRef = useRef<ChannelUnreadCountEntry>({
    channels: [],
    timetokens: [],
    metadata: {},
  });
  const nextPageTokenAllRef = useRef<string | undefined>(undefined);
  const hasNextPageAllRef = useRef<boolean>(true);

  const filter = useMemo(() => {
    const constantFilter = `channel.custom.title != ""`;
    const sIdFilter = sIds.map((x) => `custom.sid == "${x}"`).join('||');
    const filterType =
      type === ChannelCustomType.All
        ? `channel.custom.type LIKE "*thread"`
        : type === ChannelCustomType.Zoai
        ? `channel.custom.title == "zo.ai"`
        : `channel.custom.type == "${type}"`;
    return `(${filterType}) && ${constantFilter}`;
  }, [sIds, type]);

  const processChannelData = useCallback(
    (channel: any, sellerId: string, lastTimetoken: string) => {
      if (!channel?.id || !channel?.['custom']) return;
      console.log('channel 877777', channel);
      const channelCustom = {
        ...channel?.['custom'],
        id: channel.id,
        sellerWorkspaceId: sellerId,
        updatedAt: channel?.updated,
        last_message_time_token: channel?.['custom']?.last_message_time_token,
        // latestMessageTimeToken: channel?.['custom']?.latestMessageTimeToken,
        latestMessageTimeToken:
          channel?.['custom']?.latestMessageTimeToken ||
          new Date(channel?.updated).getTime().toString() + '0000',
      } as ChannelMetaData;

      const channelId = channel.id;
      const channelMetadata = formatChannelMetaData(channelCustom);
      channelDataRef.current[channelId] = channelMetadata;
      if (!unreadCountInputDataRef.current.channels.includes(channelId)) {
        const { type, title } = channelCustom;
        const metadata: ChannelLastTimeMetadata = {
          type: title === 'zo.ai' ? 'zo.ai' : type,
          lastTimetoken,
        };
        unreadCountInputDataRef.current.channels.push(channelId);
        unreadCountInputDataRef.current.timetokens.push(lastTimetoken);
        unreadCountInputDataRef.current.metadata[channelId] = metadata;
      }
    },
    []
  );

  const fetchUnreadMessageCount = useCallback(async () => {
    if (!pubnub) return;
    const { channels, timetokens, metadata } = unreadCountInputDataRef.current;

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
    } finally {
      unreadCountInputDataRef.current = {
        channels: [],
        timetokens: [],
        metadata: {},
      };
    }
  }, [pubnub]);

  const handleFetchChannelMetadataApi = useCallback(
    async (
      filter: string,
      nextPageToken: string | undefined,
      sort?: string | undefined
    ): Promise<{
      hasNextPage: boolean;
      next: string | undefined;
    } | null> => {
      if (!pubnub) return null;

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
        page: { next: nextPageToken },
        sort: { 'channel.updated': sort  ?? 'desc'},
        filter,
      });

      if (response.status !== 200 || !response?.data?.length) {
        return { hasNextPage: false, next: undefined };
      }

      response.data.forEach((item) => {
        const sellerId = item?.custom?.['sid'] as string;
        const lastTimeToken =
          (item?.custom?.['last_message_time_token'] as string) || '0';
        processChannelData(item.channel, sellerId, lastTimeToken);
      });

      if (Object.keys(channelDataRef.current).length !== 0) {
        dispatch(upsertChannel(channelDataRef.current));
        channelDataRef.current = {};
      }
      await fetchUnreadMessageCount();

      if (response.data?.length < BATCH_SIZE) {
        return { hasNextPage: false, next: response.next };
      }

      return { hasNextPage: true, next: response.next };
    },
    [fetchUnreadMessageCount, processChannelData, pubnub, uuid]
  );

  const fetchDataWithoutPagination = useCallback(
    async (filter: string) => {
      while (hasNextPageAllRef.current) {
        const response = await handleFetchChannelMetadataApi(
          filter,
          nextPageTokenAllRef.current
        );

        if (!response) return;
        hasNextPageAllRef.current = response.hasNextPage;

        if (response.next !== nextPageTokenAllRef.current) {
          nextPageTokenAllRef.current = response.next;
        } else {
          hasNextPageAllRef.current = false;
          nextPageTokenAllRef.current = undefined;
        }
      }
    },
    [handleFetchChannelMetadataApi]
  );

  const fetchChannelMetadata = useCallback(
    async (isRefresh?: boolean) => {
      if (isRefresh) nextPageTokenRef.current[type] = undefined;
      const nextPageToken = nextPageTokenRef.current[type];
      const response = await handleFetchChannelMetadataApi(
        filter,
        nextPageToken
      );
      if (!response) return;
      hasNextPageRef.current[type] = response.hasNextPage;
      if (response.next !== nextPageToken) {
        nextPageTokenRef.current[type] = response.next;
      } else {
        hasNextPageRef.current[type] = false;
      }
    },
    [filter, handleFetchChannelMetadataApi, type]
  );

  const fetchChannelMetadataByIds = useCallback(
    async (channelIds: string[]) => {
      const channelIdFilter = channelIds
        .map((x) => `channel.id == "${x}"`)
        .join(' || ');
        console.log('I am fetching channel metadata by ids', channelIdFilter);
      await fetchDataWithoutPagination(`(${filter}) && (${channelIdFilter})`);
    },
    [fetchDataWithoutPagination, filter]
  );

  const fetchChannelMetadataByCustomerIds = useCallback(
    async (customerIds: string[]) => {
      const customerIdFilter = customerIds
        .map((x) => `channel.custom.customer_id == "${x}"`)
        .join(' || ');
      await fetchDataWithoutPagination(`(${filter}) && (${customerIdFilter})`);
    },
    [fetchDataWithoutPagination, filter]
  ); 



  const fetchChannelMetadataByUpdatedTimeGreaterThan = useCallback(
    async (updatedTime: string) => {
      const updatedTimeFilter = `channel.updated >= "${updatedTime}"`;
      await handleFetchChannelMetadataApi(`${filter} && ${updatedTimeFilter}`, undefined, 'asc').then((res) => {
        if (res) {
          dispatch(updateGreaterThanChannelsFetchedForNotFoundChannel(true));
        }
      });
    },
    [filter, handleFetchChannelMetadataApi]
  );

  const fetchChannelMetadataByUpdatedTimeLessThan = useCallback(
    async (updatedTime: string) => {
      const updatedTimeFilter = `channel.updated <= "${updatedTime}"`;
      await handleFetchChannelMetadataApi(`${filter} && ${updatedTimeFilter}`, undefined).then((res) => {
        if (res) {
          dispatch(updateLessThanChannelsFetchedForNotFoundChannel(true));
        }
      });
    },
    [filter, handleFetchChannelMetadataApi]
  );

  

  return {
    fetchChannelMetadata,
    hasNextPage: hasNextPageRef.current[type],
    fetchChannelMetadataByIds,
    fetchChannelMetadataByCustomerIds,
    fetchChannelMetadataByUpdatedTimeGreaterThan,
    fetchChannelMetadataByUpdatedTimeLessThan,
  };
};
