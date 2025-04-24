import {
  ChannelCustomType,
  useGetPaginatedThreadsList,
} from '@zonofi/chats-common';
import {
  AppliedFiltersData,
  ThreadsListBody,
  ThreadStatusFilterRequest,
  BooleanFilterKeys,
  ChannelDetails,
  ChannelTypeEnum,
  getClosedIssueThreads,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  getMobileAppliedFilterByScreen,
  getUnreadMesssageCount,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  SectionAppliedItem,
  SectionFilterKeys,
  TreeFilterKeys,
  useGetThreadsListMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { camelCase, isEqual } from 'lodash';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getSelectedFilterIds, hasAppliedFilters } from '../../smart-filter';
import { ThreadsScreenTabs } from '../../types';

const THREADS_SCREEN_TABS_MAP = {
  [ThreadsScreenTabs.Routes]: ChannelCustomType.CustomerThread,
  [ThreadsScreenTabs.Customers]: ChannelCustomType.CustomerThread,
  [ThreadsScreenTabs.Issues]: ChannelCustomType.IssueThread,
  [ThreadsScreenTabs.Groups]: ChannelCustomType.GroupThread,
};

export const useApplyThreadsFilter = ({
  screen,
  type,
}: {
  screen: MobileSiftScreen;
  type: ThreadsScreenTabs;
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const customerThreads = useAppSelector(getCustomerThreads);
  const issueThreads = useAppSelector(getIssueThreads);
  const groupThreads = useAppSelector(getGroupThreads);
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const closedIssueThreadsCount = useAppSelector(getClosedIssueThreads).length;
  const [post, response] = useGetThreadsListMutation();
  const { fetchChannelMetadataByIds } = useGetPaginatedThreadsList(
    THREADS_SCREEN_TABS_MAP[type]
  );
  const [filteredCustomerThreads, setFilteredCustomerThreads] =
    useState<ChannelDetails[]>(customerThreads);
  const [filteredIssueThreads, setFilteredIssueThreads] =
    useState<ChannelDetails[]>(issueThreads);

  const { booleanFilter = [], ...restAppliedFilters } = appliedFilters || {};
  const appliedFilterRef = useRef(restAppliedFilters);

  const filtersApplied = useMemo(() => {
    const applied = hasAppliedFilters(screen, restAppliedFilters);
    const isUnreadFilterApplied = booleanFilter.includes(
      BooleanFilterKeys.UnreadMessages
    );
    return {
      onlyUnread: isUnreadFilterApplied,
      onlyOthers: applied,
      both: isUnreadFilterApplied && applied,
    };
  }, [booleanFilter, restAppliedFilters, screen]);

  const filterUnreadThreads = useCallback(
    (threads: ChannelDetails[]): ChannelDetails[] => {
      if (filtersApplied.onlyUnread) {
        const unread = threads.filter(
          ({ id }) => unReadMessagesCount[id]?.count > 0
        );
        return unread;
      }
      return threads;
    },
    [filtersApplied.onlyUnread, unReadMessagesCount]
  );

  const getFilteredData = useCallback(
    (filteredIds: string[], threads: ChannelDetails[]): ChannelDetails[] => {
      const filteredThreads = threads.filter(({ id }) =>
        filteredIds.includes(id)
      );
      if (filteredThreads.length !== filteredIds.length) {
        const foundIds = filteredThreads.map(({ id }) => id);
        const notFoundIds = filteredIds.filter((x) => !foundIds.includes(x));
        if (notFoundIds.length) fetchChannelMetadataByIds(notFoundIds);
      }
      return filteredThreads;
    },
    [fetchChannelMetadataByIds]
  );

  const handleRequest = useCallback(
    (payload: ThreadsListBody) => {
      post({
        workspaceId: sellerWorkspaceId,
        body: payload,
        sellerWorkspaceId,
      });
    },
    [post, sellerWorkspaceId]
  );

  useEffect(() => {
    if (
      !isEqual(appliedFilterRef.current, restAppliedFilters) &&
      filtersApplied.onlyOthers
    ) {
      appliedFilterRef.current = restAppliedFilters;

      if (screen === MobileSiftScreen.CUSTOMER_THREADS) {
        const payload = buildPayloadForCustomerThread(restAppliedFilters || {});
        handleRequest(payload);
      }
      if (screen === MobileSiftScreen.ISSUE_THREADS) {
        const payload = buildPayloadForIssueThread(restAppliedFilters || {});
        handleRequest(payload);
      }
    }
  }, [
    customerThreads,
    issueThreads,
    restAppliedFilters,
    screen,
    handleRequest,
    filtersApplied.onlyOthers,
  ]);

  useEffect(() => {
    let filteredCustomerThreads = customerThreads;
    let filteredIssueThreads = issueThreads;
    if (filtersApplied.onlyOthers && response.isSuccess) {
      const filteredChannelIds =
        response.data?.channels?.map?.((item) => item.id) || [];
      if (response.originalArgs?.body?.filter?.channelType === 'C') {
        const filteredChannels = getFilteredData(
          filteredChannelIds,
          customerThreads
        );
        filteredCustomerThreads = filteredChannels;
      }
      if (
        response.originalArgs?.body?.filter?.channelType ===
        ChannelTypeEnum.ISSUETHREAD
      ) {
        const filteredChannels = getFilteredData(
          filteredChannelIds,
          issueThreads
        );
        filteredIssueThreads = filteredChannels;
      }
    }
    if (filtersApplied.onlyUnread) {
      if (screen === MobileSiftScreen.CUSTOMER_THREADS) {
        const unreadChannels = filterUnreadThreads(filteredCustomerThreads);
        filteredCustomerThreads = unreadChannels;
      }
      if (screen === MobileSiftScreen.ISSUE_THREADS) {
        const unreadChannels = filterUnreadThreads(filteredIssueThreads);
        filteredIssueThreads = unreadChannels;
      }
    }
    setFilteredCustomerThreads(filteredCustomerThreads);
    setFilteredIssueThreads(filteredIssueThreads);
  }, [
    customerThreads,
    filterUnreadThreads,
    filtersApplied.onlyOthers,
    filtersApplied.onlyUnread,
    getFilteredData,
    issueThreads,
    response,
    screen,
  ]);

  return {
    isLoading: response.isLoading,
    issueThreads: filteredIssueThreads,
    customerThreads: filteredCustomerThreads,
    groupThreads,
    closedIssueThreadsCount,
    areFiltersApplied: filtersApplied.onlyOthers,
  };
};

const buildPayloadForCustomerThread = (
  appliedFilters: AppliedFiltersData
): ThreadsListBody => {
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
    filter: {
      channelType: 'C',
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
    },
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

const buildPayloadForIssueThread = (
  appliedFilters: AppliedFiltersData
): ThreadsListBody => {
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
    filter: {
      channelType: 'THT',
      teamMemberIds: teamMember,
      divisionIds: [],
      cfaIds: [],
      status: {
        transactionType,
      },
      customers,
    },
  };
};
