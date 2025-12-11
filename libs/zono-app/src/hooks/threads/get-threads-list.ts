import { useCallback, useState } from 'react';
import {
  ChannelCustomType,
  ThreadsPayload,
  useGetThreads,
} from '@zonofi/chats-common';
import {
  AppliedFiltersData,
  BooleanFilterKeys,
  ChannelDetails,
  getMobileAppliedFilterByScreen,
  getUnreadMesssageCount,
  ListFilterKeys,
  MobileSiftScreen,
  SectionAppliedItem,
  SectionFilterKeys,
  ThreadsFilterRequest,
  ThreadStatusFilterRequest,
  TreeFilterKeys,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getSelectedFilterIds, hasAppliedFilters } from '../../smart-filter';
import { camelCase } from 'lodash';
import { shallowEqual } from 'react-redux';

interface ThreadsListPayload {
  screen: MobileSiftScreen;
}

type FiltersPayload = Omit<ThreadsFilterRequest, 'channelType'>;

export const useGetThreadsList = ({ screen }: ThreadsListPayload) => {
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(screen),
    shallowEqual
  );
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const { fetchThreads } = useGetThreads();

  const [threads, setThreads] = useState<ChannelDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [nextPageToken, setNextPageToken] = useState<string | undefined>();
  const [hasMore, setHasMore] = useState(true);

  const { booleanFilter = [], ...restAppliedFilters } = appliedFilters || {};
  const isFilterApplied = hasAppliedFilters(screen, restAppliedFilters);

  /** Filter unread threads if unread filter applied */
  const filterUnreadThreads = useCallback(
    (threads: ChannelDetails[]): ChannelDetails[] => {
      const isUnreadFilterApplied =
        restAppliedFilters.listFilter?.[ListFilterKeys.ThreadStatus]?.some(
          (f) => f.id === 'unread'
        ) ?? false;

      if (isUnreadFilterApplied) {
        return threads.filter(({ id }) => unReadMessagesCount[id]?.count > 0);
      }
      return threads;
    },
    [restAppliedFilters.listFilter, unReadMessagesCount]
  );

  /** Build filter payload based on screen type */
  const buildFilters = useCallback(
    (type: ChannelCustomType): FiltersPayload | undefined => {
      if (type === ChannelCustomType.CustomerThread)
        return buildCustomerThreadFilter(restAppliedFilters);
      if (type === ChannelCustomType.IssueThread)
        return buildIssueThreadFilter(restAppliedFilters);
      return undefined;
    },
    [restAppliedFilters]
  );

  /** Main fetch logic (supports pagination) */
  const fetchThreadsList = useCallback(
    async ({
      type,
      refresh = false,
    }: {
      type: ChannelCustomType;
      refresh?: boolean;
    }) => {
      if (loading || (!hasMore && !refresh)) return;

      setLoading(true);

      try {
        const filters = isFilterApplied ? buildFilters(type) : undefined;

        const response = await fetchThreads({
          type,
          filters,
          refresh,
          nextPageToken: refresh ? undefined : nextPageToken,
        });

        const filteredThreads = filterUnreadThreads(response.data);

        setThreads((prev) =>
          refresh
            ? filteredThreads
            : [
                ...prev,
                ...filteredThreads.filter(
                  (x) => !prev.some((p) => p.id === x.id)
                ),
              ]
        );

        setNextPageToken(response.nextPageToken);
        setHasMore(response.hasMore);
      } catch (error) {
        console.error('fetchThreadsList error:', error);
      } finally {
        setLoading(false);
      }
    },
    [
      fetchThreads,
      loading,
      hasMore,
      isFilterApplied,
      buildFilters,
      filterUnreadThreads,
      nextPageToken,
    ]
  );

  return {
    threads,
    fetchThreadsList,
    isLoadingThreads: loading,
    isFilterApplied,
    nextPageToken,
    hasMore,
  };
};

/** Filter builders (unchanged) */

export const buildCustomerThreadFilter = (
  appliedFilters: AppliedFiltersData
): FiltersPayload => {
  const teamMember = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.TeamMembers
  ) as string[];
  const cfas = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.Cfa
  ) as string[];
  const divisions = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.Divisions
  ) as string[];
  const routesIds = getSelectedFilterIds(
    appliedFilters,
    TreeFilterKeys.Routes
  ) as string[];
  const segmentsIds = getSelectedFilterIds(
    appliedFilters,
    TreeFilterKeys.Segments
  ) as string[];
  const dynamicSegmentIds = getSelectedFilterIds(
    appliedFilters,
    TreeFilterKeys.DynamicSegments
  ) as string[];
  const customerLifeCycleIds = getSelectedFilterIds(
    appliedFilters,
    TreeFilterKeys.CustomerLifeCycle
  ) as string[];

  const statusFilters =
    appliedFilters?.sectionFilter?.[SectionFilterKeys.Status] || [];
  const otherFilters =
    appliedFilters?.sectionFilter?.[SectionFilterKeys.Other] || [];

  const typeFilter = otherFilters
    .filter((x) => camelCase(x.section) === 'type')
    .map((item) => item.id);
  const customerStatusFilter = otherFilters
    .filter((x) => camelCase(x.section) === 'customerStatus')
    .map((item) => item.id);
  const whatsappFilter = otherFilters
    .filter((x) => camelCase(x.section) === 'whatsapp')
    .map((item) => item.id);

  return {
    teamMemberIds: teamMember,
    divisionIds: divisions,
    cfaIds: cfas,
    routes: routesIds,
    customerSegment: segmentsIds,
    customers: [],
    status: getCustomerStatusFilters(statusFilters),
    customerStatus: customerStatusFilter,
    type: typeFilter,
    whatsapp: whatsappFilter,
    dynamicSegment: dynamicSegmentIds,
    customerLifeCycle: customerLifeCycleIds,
  };
};

const getCustomerStatusFilters = (
  statusFilters: SectionAppliedItem[]
): ThreadStatusFilterRequest => {
  const filter: Record<string, string[]> = {};

  statusFilters.forEach(({ section, id }) => {
    if (!filter[section]) filter[section] = [];
    const value = id.split('-').slice(-1)[0];
    filter[section].push(value);
  });

  return filter;
};

const buildIssueThreadFilter = (
  appliedFilters: AppliedFiltersData
): FiltersPayload => {
  const teamMember = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.TeamMembers
  ) as string[];
  const customers = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.Customers
  ) as string[];
  const transactionType = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.IssueType
  ) as string[];

  return {
    teamMemberIds: teamMember,
    divisionIds: [],
    cfaIds: [],
    status: { transactionType },
    customers,
  };
};
