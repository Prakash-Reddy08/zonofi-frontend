import {
  ChannelCustomType,
  ThreadsPayload,
  useGetThreads,
} from '@zonofi/chats-common';
import {
  AppliedFiltersData,
  BooleanFilterKeys,
  ChannelByFolder,
  ChannelDetails,
  dispatch,
  getMobileAppliedFilterByScreen,
  getUnreadMesssageCount,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  SectionAppliedItem,
  SectionFilterKeys,
  ThreadsFilterRequest,
  ThreadStatusFilterRequest,
  TreeFilterKeys,
  updateShowRoutes,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetChannelByFolderQuery,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { getSelectedFilterIds, hasAppliedFilters } from '../../smart-filter';
import { camelCase } from 'lodash';

interface ThreadsListPayload {
  screen: MobileSiftScreen;
}

type FiltersPayload = Omit<ThreadsFilterRequest, 'channelType'>;

export const useGetThreadsList = ({ screen }: ThreadsListPayload) => {
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const { fetchThreads, isLoadingThreads } = useGetThreads();
  const [threads, setThreads] = useState<ChannelDetails[]>([]);
  const [routes, setRoutes] = useState<ChannelByFolder[]>([]);
  const [fetchRoutes, routesResponse] = useLazyGetChannelByFolderQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUser = useGetLoggedInUserType();

  const { booleanFilter = [], ...restAppliedFilters } = appliedFilters || {};
  const isFilterApplied = hasAppliedFilters(screen, restAppliedFilters);

  const filterUnreadThreads = useCallback(
    (threads: ChannelDetails[]): ChannelDetails[] => {
      const isUnreadFilterApplied = booleanFilter.includes(
        BooleanFilterKeys.UnreadMessages
      );
      if (isUnreadFilterApplied) {
        const unread = threads.filter(
          ({ id }) => unReadMessagesCount[id]?.count > 0
        );
        return unread;
      }
      return threads;
    },
    [booleanFilter, unReadMessagesCount]
  );

  const handleRequest = useCallback(
    (payload: ThreadsPayload) => {
      fetchThreads(payload).then((data) => {
        const filtered = filterUnreadThreads(data);
        console.log('useGetThreadsList line:68', data.length);
        setThreads(filtered);
      });
    },
    [fetchThreads, filterUnreadThreads]
  );

  const fetchThreadsList = useCallback(
    ({ type, ...rest }: Omit<ThreadsPayload, 'filters'>) => {
      if (isFilterApplied) {
        if (type === ChannelCustomType.CustomerThread) {
          const filters = buildCustomerThreadFilter(restAppliedFilters || {});
          handleRequest({ type, filters, ...rest });
        }
        if (type === ChannelCustomType.IssueThread) {
          const filters = buildIssueThreadFilter(restAppliedFilters || {});
          handleRequest({ type, filters, ...rest });
        }
      } else {
        handleRequest({ type, ...rest });
      }
    },
    [handleRequest, isFilterApplied, restAppliedFilters]
  );

  const getRoutes = useCallback(() => {
    fetchRoutes({ sellerWorkspaceId: workspaceId, folderType: 'routes' })
      .unwrap()
      .then((data) => setRoutes(data));
  }, []);

  useEffect(() => {
    const needToShowRoutes =
      loggedInUser === 'sales' &&
      (routesResponse?.isFetching ||
        routesResponse?.isLoading ||
        routes.length !== 0);
    dispatch(updateShowRoutes(needToShowRoutes));
  }, [loggedInUser, routes, routesResponse]);

  return {
    threads,
    fetchThreadsList,
    isLoadingThreads: isLoadingThreads || routesResponse.isLoading,
    getRoutes,
    routes,
    isFilterApplied,
  };
};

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
    status: {
      transactionType,
    },
    customers,
  };
};
