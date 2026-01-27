import {
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getClosedIssueThreads,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  store,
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
  nextPageToken?: string;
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
  const { fetchThreadsData, processThreadData } = useGetThreadsListFromApi();
  const { fetchChannelDataFromPubnub, processChannelMetaData } =
    useGetThreadsListFromPubnub();
  const { fetchUnreadMessageCount } = useGetUnreadCount();

  // Pagination + temporary data refs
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

  /** Helper: check if any filter applied */
  const hasAppliedFilters = useCallback((filters?: FiltersPayload) => {
    if (isEmpty(filters)) return false;
    const { status, ...restFilters } = filters || {};
    const statusFiltersApplied =
      Object.values(status || {}).flatMap((x) => x).length !== 0;
    const restFiltersApplied =
      Object.values(restFilters || {}).flatMap((x) => x).length !== 0;
    return statusFiltersApplied || restFiltersApplied;
  }, []);

  /** Process & store metadata for unread count tracking */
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

  /** Internal helper: process paginated data */
  const processResponse = useCallback(
    <T>(
      data: T[],
      processItemFn: (item: T) => Partial<ChannelDetails> | undefined
    ) => {
      data.forEach((item) => {
        const parsed = processItemFn(item);
        if (parsed) processChannelItem(parsed);
      });
    },
    [processChannelItem]
  );

  /** --- Main Paginated Fetch --- */
  const fetchThreads = useCallback(
    async ({
      type,
      filters,
      isClosedIssues = false,
      refresh = false,
      nextPageToken,
    }: ThreadsPayload): Promise<{
      data: ChannelDetails[];
      hasMore: boolean;
      nextPageToken: string | undefined;
    }> => {
      try {
        // Reset pagination if requested
        if (refresh) nextPageTokenRef.current[type] = undefined;

        const currentToken = nextPageToken ?? nextPageTokenRef.current[type];
        const filterApplied = hasAppliedFilters(filters);
        const selectorFn =
          type === ChannelCustomType.IssueThread && isClosedIssues
            ? selectorMap['closedissues']
            : selectorMap[type as keyof typeof selectorMap];

        let responseData: ChannelDetails[] = [];
        let newNextPageToken: string | undefined;

        // Case 1: Filtered threads → API only
        if (filterApplied) {
          const response = await fetchThreadsData({
            channelType: ThreadTabTypeMap[type] || 'C',
            filters,
            nextPageToken: currentToken,
          });

          if (response?.data?.length) {
            processResponse(response.data, processThreadData);
            responseData = response.data.map(
              processThreadData
            ) as ChannelDetails[];
            newNextPageToken = response.nextPage;
          }
        }
        // Case 2: Unfiltered Customer threads → API
        else if (type === ChannelCustomType.CustomerThread) {
          const response = await fetchThreadsData({
            channelType: ThreadTabTypeMap[type] || 'C',
            nextPageToken: currentToken,
          });

          if (response?.data?.length) {
            processResponse(response.data, processThreadData);
            responseData = response.data.map(
              processThreadData
            ) as ChannelDetails[];
            newNextPageToken = response.nextPage;
          }
        }
        // Case 3: Issue / Group threads → PubNub
        else {
          const response = await fetchChannelDataFromPubnub({
            type,
            nextPageToken: currentToken,
          });

          if (response?.data?.length) {
            processResponse(response.data, processChannelMetaData);
            responseData = response.data
              .map(processChannelMetaData)
              .filter(Boolean) as ChannelDetails[];
            newNextPageToken = response.nextPage;
          }
        }

        // Update Redux Store
        if (Object.keys(channelDataRef.current).length) {
          dispatch(upsertChannel(channelDataRef.current));
          channelDataRef.current = {};
        }

        // Update unread counts
        if (unreadCountInputDataRef.current.channels.length > 0) {
          fetchUnreadMessageCount(unreadCountInputDataRef.current).finally(
            () => {
              unreadCountInputDataRef.current = {
                channels: [],
                timetokens: [],
                metadata: {},
              };
            }
          );
        }

        // Persist token for future calls
        nextPageTokenRef.current[type] = newNextPageToken;

        // Prepare final list (sorted)
        let finalThreads: ChannelDetails[];

        if (filterApplied) {
          finalThreads = sortThreads(responseData);
        } else {
          const storeData =
            (selectorFn?.(store.getState()) as ChannelDetails[]) ?? [];
          finalThreads = sortThreads(storeData);
        }
        return {
          data: finalThreads,
          hasMore:
            newNextPageToken !== undefined && newNextPageToken !== 'stop',
          nextPageToken: newNextPageToken,
        };
      } catch (error) {
        console.error('fetchThreads error:', error);
        return { data: [], hasMore: false, nextPageToken: undefined };
      }
    },
    [
      fetchThreadsData,
      fetchChannelDataFromPubnub,
      processChannelMetaData,
      processThreadData,
      processResponse,
      fetchUnreadMessageCount,
      hasAppliedFilters,
    ]
  );

  return {
    fetchThreads,
    threadsSelectorMap: selectorMap,
    getNextPageToken: (type: ChannelCustomType) =>
      nextPageTokenRef.current[type],
  };
};
