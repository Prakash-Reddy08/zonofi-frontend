import {
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  upsertChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChannelCustomType } from '../types';
import {
  FiltersPayload,
  useGetThreadsListFromApi,
} from './get-threads-list-from-api';
import { useGetThreadsListFromPubnub } from './get-threads-list-from-pubnub';
import { useCallback, useRef } from 'react';
import { isEmpty, isUndefined } from 'lodash';
import {
  ChannelLastTimeMetadata,
  ChannelUnreadCountEntry,
  useGetUnreadCount,
} from './get-unread-count';
import { sortThreads } from '../functions';

interface ThreadsListPayload {
  type: ChannelCustomType;
}

interface ThreadsPayload extends ThreadsListPayload {
  filters?: FiltersPayload;
}

type NextPageToken = Record<ChannelCustomType, string | undefined>;
type ChannelDataEntry = Record<string, Partial<ChannelDetails>>;

const ThreadTabTypeMap: Partial<Record<ChannelCustomType, string>> = {
  [ChannelCustomType.CustomerThread]: 'C',
  [ChannelCustomType.IssueThread]: ChannelTypeEnum.ISSUETHREAD,
  [ChannelCustomType.GroupThread]: ChannelTypeEnum.GROUPTHREAD,
};

export const useGetThreads = () => {
  const { fetchThreadsData, processThreadData } = useGetThreadsListFromApi();
  const { fetchChannelDataFromPubnub, processChannelMetaData } =
    useGetThreadsListFromPubnub();
  const { fetchUnreadMessageCount } = useGetUnreadCount();
  const nextPageTokenRef = useRef<NextPageToken>(
    Object.fromEntries(
      Object.values(ChannelCustomType).map((x) => [x, undefined])
    ) as NextPageToken
  );
  const customerThreads = useAppSelector(getCustomerThreads);
  const issueThreads = useAppSelector(getIssueThreads);
  const groupThreads = useAppSelector(getGroupThreads);
  const channelDataRef = useRef<ChannelDataEntry>({});
  const unreadCountInputDataRef = useRef<ChannelUnreadCountEntry>({
    channels: [],
    timetokens: [],
    metadata: {},
  });

  const hasAppliedFilters = useCallback((filters: FiltersPayload) => {
    if (isEmpty(filters)) return false;
    const { status, ...restFilters } = filters;
    const statusFiltersApplied =
      Object.values(status || {}).flatMap((x) => x).length !== 0;
    const restFiltersApplied =
      Object.values(restFilters || {}).flatMap((x) => x).length !== 0;
    return statusFiltersApplied || restFiltersApplied;
  }, []);

  const processChannelItem = useCallback((channel: Partial<ChannelDetails>) => {
    const channelId = channel.id;
    if (!channelId) return;
    channelDataRef.current[channelId] = channel;
    if (!unreadCountInputDataRef.current.channels.includes(channelId)) {
      const { type = '', lastVisitedTimeToken = '' } = channel || {};
      const metadata: ChannelLastTimeMetadata = {
        type: type,
        lastTimetoken: lastVisitedTimeToken,
      };
      if (!isEmpty(lastVisitedTimeToken)) {
        unreadCountInputDataRef.current.channels.push(channelId);
        unreadCountInputDataRef.current.timetokens.push(lastVisitedTimeToken);
        unreadCountInputDataRef.current.metadata[channelId] = metadata;
      }
    }
  }, []);

  const fetchThreadsList = useCallback(
    async ({ type }: ThreadsListPayload) => {
      if (type === ChannelCustomType.CustomerThread) {
        const response = await fetchThreadsData({
          channelType: ThreadTabTypeMap[type] || 'C',
          nextPageToken: nextPageTokenRef.current[type],
        });
        if (!response) return;
        response.data.forEach((item) => {
          const data = processThreadData(item);
          processChannelItem(data);
        });
        nextPageTokenRef.current[type] = response.nextPage;
      } else {
        const response = await fetchChannelDataFromPubnub({
          type,
          nextPageToken: nextPageTokenRef.current[type],
        });
        if (!response) return;
        response.data.forEach((item) => {
          const data = processChannelMetaData(item);
          if (data) processChannelItem(data);
        });
        nextPageTokenRef.current[type] = response.nextPage;
      }
      if (Object.keys(channelDataRef.current).length !== 0) {
        dispatch(upsertChannel(channelDataRef.current));
        channelDataRef.current = {};
      }
      fetchUnreadMessageCount(unreadCountInputDataRef.current).finally(() => {
        unreadCountInputDataRef.current = {
          channels: [],
          timetokens: [],
          metadata: {},
        };
      });
    },
    [
      fetchChannelDataFromPubnub,
      fetchThreadsData,
      fetchUnreadMessageCount,
      processChannelItem,
      processChannelMetaData,
      processThreadData,
    ]
  );

  const fetchChannelByIds = useCallback(
    async (
      type: ChannelCustomType,
      channelIds: string[]
    ): Promise<ChannelDetails[]> => {
      let nextPageToken: string | undefined = undefined;
      let hasNextPage: boolean = true;
      const channelData: ChannelDetails[] = [];

      while (hasNextPage) {
        const response = await fetchChannelDataFromPubnub({
          type,
          channelIds,
          nextPageToken,
        });
        if (!response || !response.data.length) {
          hasNextPage = false;
          break;
        }
        response.data.forEach((item) => {
          const data = processChannelMetaData(item);
          if (data) {
            processChannelItem(data);
            channelData.push(data as ChannelDetails);
          }
        });
        nextPageToken = response.nextPage;
      }
      return channelData;
    },
    [fetchChannelDataFromPubnub, processChannelItem, processChannelMetaData]
  );

  const fetchThreads = useCallback(
    async ({ type, filters }: ThreadsPayload): Promise<ChannelDetails[]> => {
      const isFilterApplied = filters && hasAppliedFilters(filters);
      if (type === ChannelCustomType.CustomerThread && !isFilterApplied) {
        fetchThreadsList({ type });
        return sortThreads(customerThreads);
      }
      if (isFilterApplied) {
        const response = await fetchThreadsData({
          channelType: ThreadTabTypeMap[type] || 'C',
          filters: filters,
          nextPageToken: undefined,
        });
        if (!response?.data.length) return [];
        const data = response.data.map((item) => processThreadData(item));
        if (type === ChannelCustomType.CustomerThread)
          return sortThreads(data as ChannelDetails[]);
        const threadsData =
          type === ChannelCustomType.IssueThread
            ? issueThreads
            : type === ChannelCustomType.GroupThread
            ? groupThreads
            : [];
        const filteredIds = data
          .map(({ id }) => id)
          .filter((x) => !isUndefined(x));

        const filteredThreads = threadsData.filter(({ id }) =>
          filteredIds.includes(id)
        );
        if (filteredThreads.length === filteredIds.length)
          return sortThreads(data as ChannelDetails[]);
        const foundIds = filteredThreads.map(({ id }) => id);
        const notFoundIds = filteredIds.filter((x) => !foundIds.includes(x));
        if (notFoundIds.length) {
          const restData = await fetchChannelByIds(type, notFoundIds);
          data.push(...restData);
        }
        return sortThreads(data as ChannelDetails[]);
      }
      fetchThreadsList({ type });
      const threadsData =
        type === ChannelCustomType.IssueThread
          ? issueThreads
          : type === ChannelCustomType.GroupThread
          ? groupThreads
          : [];
      return sortThreads(threadsData);
    },
    [
      customerThreads,
      fetchChannelByIds,
      fetchThreadsData,
      fetchThreadsList,
      groupThreads,
      hasAppliedFilters,
      issueThreads,
      processThreadData,
    ]
  );

  return { fetchThreads };
};
