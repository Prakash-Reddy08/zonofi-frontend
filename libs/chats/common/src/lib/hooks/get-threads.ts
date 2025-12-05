import {
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getClosedIssueThreads,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  store,
  ThreadListChannel,
  upsertChannel,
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
import { AppContext } from 'pubnub';
import { isWeb } from '@zonofi/common';

interface ThreadsListPayload {
  type: ChannelCustomType;
}

export interface ThreadsPayload extends ThreadsListPayload {
  filters?: FiltersPayload;
  isClosedIssues?: boolean;
  refresh?: boolean;
}

type NextPageToken = Record<ChannelCustomType, string | undefined>;
type ChannelDataEntry = Record<string, Partial<ChannelDetails>>;

const ThreadTabTypeMap: Partial<Record<ChannelCustomType, string | string[]>> =
  {
    [ChannelCustomType.CustomerThread]: isWeb() ? ['C', 'WAHA', 'WAGR'] : ['C'],
    [ChannelCustomType.IssueThread]: [ChannelTypeEnum.ISSUETHREAD],
    [ChannelCustomType.GroupThread]: [ChannelTypeEnum.GROUPTHREAD],
  };

const selectorMap = {
  [ChannelCustomType.CustomerThread]: getCustomerThreads,
  [ChannelCustomType.IssueThread]: getIssueThreads,
  [ChannelCustomType.GroupThread]: getGroupThreads,
  closedissues: getClosedIssueThreads,
};

export const useGetThreads = () => {
  const { fetchThreadsData, processThreadData, isLoadingThreads } =
    useGetThreadsListFromApi();
  const { fetchChannelDataFromPubnub, processChannelMetaData } =
    useGetThreadsListFromPubnub();
  const { fetchUnreadMessageCount } = useGetUnreadCount();
  const nextPageTokenRef = useRef<NextPageToken>(
    Object.fromEntries(
      Object.values(ChannelCustomType).map((x) => [x, undefined])
    ) as NextPageToken
  );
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
      if (!isEmpty(lastVisitedTimeToken)) {
        const lastVisited = `${lastVisitedTimeToken}${'0'.repeat(
          17 - lastVisitedTimeToken.length
        )}`;
        const metadata: ChannelLastTimeMetadata = {
          type: type,
          lastTimetoken: lastVisited,
        };
        unreadCountInputDataRef.current.channels.push(channelId);
        unreadCountInputDataRef.current.timetokens.push(lastVisited);
        unreadCountInputDataRef.current.metadata[channelId] = metadata;
      }
    }
  }, []);

  const processResponse = useCallback(
    <T>(
      data: T[],
      processItemFn: (item: T) => Partial<ChannelDetails> | undefined
    ) => {
      data.forEach((item) => {
        const data = processItemFn(item);
        if (data) processChannelItem(data);
      });
    },
    [processChannelItem]
  );

  const fetchThreadsList = useCallback(
    async ({ type }: ThreadsListPayload) => {
      const isCustomerThread = type === ChannelCustomType.CustomerThread;
      const response = isCustomerThread
        ? await fetchThreadsData({
            channelType: ThreadTabTypeMap[type] || ['C', 'WAHA', 'WAGR'],
            nextPageToken: nextPageTokenRef.current[type],
          })
        : await fetchChannelDataFromPubnub({
            type,
            nextPageToken: nextPageTokenRef.current[type],
          });
      if (!response) return;
      if (isCustomerThread)
        processResponse(
          response.data as ThreadListChannel[],
          processThreadData
        );
      else
        processResponse(
          response.data as AppContext.MembershipsObject<
            AppContext.CustomData,
            AppContext.CustomData
          >[],
          processChannelMetaData
        );
      nextPageTokenRef.current[type] = response.nextPage;
      if (Object.keys(channelDataRef.current).length !== 0) {
        dispatch(upsertChannel(channelDataRef.current));
        channelDataRef.current = {};
      }
      if (unreadCountInputDataRef.current.channels.length > 0) {
        fetchUnreadMessageCount(unreadCountInputDataRef.current).finally(() => {
          unreadCountInputDataRef.current = {
            channels: [],
            timetokens: [],
            metadata: {},
          };
        });
      }
    },
    [
      fetchChannelDataFromPubnub,
      fetchThreadsData,
      fetchUnreadMessageCount,
      processChannelMetaData,
      processResponse,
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

  const fetchFilteredThreads = useCallback(
    async (
      type: ChannelCustomType,
      filters: FiltersPayload
    ): Promise<ChannelDetails[]> => {
      let nextPageToken: string | undefined = undefined;
      let hasNextPage: boolean = true;
      const channelData: ChannelDetails[] = [];
      while (hasNextPage) {
        const response = await fetchThreadsData({
          channelType: ThreadTabTypeMap[type] || 'C',
          filters,
          nextPageToken,
        });
        if (!response || !response?.data.length) {
          hasNextPage = false;
          break;
        }
        response.data.forEach((item) => {
          const data = processThreadData(item);
          if (data) {
            processChannelItem(data);
            channelData.push(data as ChannelDetails);
          }
        });
        nextPageToken = response.nextPage;
      }
      return channelData;
    },
    [fetchThreadsData, processChannelItem, processThreadData]
  );

  const fetchRemainingThreads = useCallback(
    async (
      type: ChannelCustomType,
      filteredIds: string[],
      filteredThreads: ChannelDetails[]
    ): Promise<ChannelDetails[]> => {
      const foundIds = filteredThreads.map(({ id }) => id);
      const notFoundIds = filteredIds.filter((x) => !foundIds.includes(x));
      if (notFoundIds.length) {
        const restData = await fetchChannelByIds(type, notFoundIds);
        return [...filteredThreads, ...restData];
      }
      return filteredThreads;
    },
    [fetchChannelByIds]
  );

  const fetchThreads = useCallback(
    async ({
      type,
      filters,
      isClosedIssues = false,
      refresh = false,
    }: ThreadsPayload): Promise<ChannelDetails[]> => {
      try {
        if (refresh) nextPageTokenRef.current[type] = undefined;
        const isFilterApplied =
          !isUndefined(filters) && hasAppliedFilters(filters);
        const selectorFn =
          type === ChannelCustomType.IssueThread && isClosedIssues
            ? selectorMap['closedissues']
            : selectorMap[type as keyof typeof selectorMap];
        if (isFilterApplied) {
          const data = await fetchFilteredThreads(type, filters);

          if (type === ChannelCustomType.CustomerThread) {
            return sortThreads(data as ChannelDetails[]);
          }
          const threadsData = selectorFn?.(store.getState()) ?? [];
          const filteredIds = data
            .map(({ id }) => id)
            .filter((x) => !isUndefined(x));

          const filteredThreads = threadsData.filter(({ id }) =>
            filteredIds.includes(id)
          );
          const finalThreads = await fetchRemainingThreads(
            type,
            filteredIds,
            filteredThreads
          );
          return sortThreads(finalThreads as ChannelDetails[]);
        }
        await fetchThreadsList({ type });
        const updatedThreads =
          (await waitForStoreUpdate(
            () => selectorFn?.(store.getState()) ?? [],
            (val) => val.length > 0
          )) || [];
        return sortThreads(updatedThreads);
      } catch (error) {
        console.log('fetchThreads error:', error);
        return [];
      }
    },
    [
      fetchFilteredThreads,
      fetchRemainingThreads,
      fetchThreadsList,
      hasAppliedFilters,
    ]
  );

  return { fetchThreads, isLoadingThreads, threadsSelectorMap: selectorMap };
};

function waitForStoreUpdate<T>(
  selectorFn: () => T,
  isValidFn: (val: T) => boolean,
  timeout = 3000,
  interval = 50
): Promise<T> {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const check = () => {
      const val = selectorFn();
      if (isValidFn(val)) return resolve(val);
      if (Date.now() - start > timeout)
        return reject('Timeout waiting for store update');
      setTimeout(check, interval);
    };
    check();
  });
}
