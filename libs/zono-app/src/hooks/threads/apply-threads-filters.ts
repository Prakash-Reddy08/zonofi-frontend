import {
  ChannelCustomType,
  useGetPaginatedThreadsList,
} from '@zonofi/chats-common';
import {
  AppliedFiltersData,
  ApplyThreadsFilterBodyRequest,
  ApplyThreadsFilterStatusRequest,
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
  useApplyThreadsFilterMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEqual } from 'lodash';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getSelectedMobileFilterIds,
  hasAppliedFilters,
} from '../../smart-filter';

export const useApplyThreadsFilter = ({
  screen,
  type,
}: {
  screen: MobileSiftScreen;
  type: ChannelCustomType;
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const customerThreads = useAppSelector(getCustomerThreads);
  const issueThreads = useAppSelector(getIssueThreads);
  const groupThreads = useAppSelector(getGroupThreads);
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const closedIssueThreadsCount = useAppSelector(getClosedIssueThreads).length;
  const [post, response] = useApplyThreadsFilterMutation();
  const { fetchChannelMetadataByIds } = useGetPaginatedThreadsList(type);
  const [filteredCustomerThreads, setFilteredCustomerThreads] =
    useState<ChannelDetails[]>(customerThreads);
  const [filteredIssueThreads, setFilteredIssueThreads] =
    useState<ChannelDetails[]>(issueThreads);
  // const [filteredGroupThreads, setFilteredGroupThreads] = useState<
  //   ChannelDetails[]
  // >(groupThreads);

  const { booleanFilter = [], ...restAppliedFilters } = appliedFilters || {};
  const appliedFilterRef = useRef(restAppliedFilters);

  const filterUnreadThreads = useCallback(() => {
    const isUnreadFilterApplied = booleanFilter.includes(
      BooleanFilterKeys.UnreadMessages
    );
    if (isUnreadFilterApplied) {
      if (screen === MobileSiftScreen.CUSTOMER_THREADS) {
        const unread = filteredCustomerThreads.filter(
          ({ id }) => unReadMessagesCount[id]?.count > 0
        );
        setFilteredCustomerThreads(unread);
      }
      if (screen === MobileSiftScreen.ISSUE_THREADS) {
        const unread = filteredIssueThreads.filter(
          ({ id }) => unReadMessagesCount[id]?.count > 0
        );
        setFilteredIssueThreads(unread);
      }
    }
  }, [
    booleanFilter,
    filteredCustomerThreads,
    filteredIssueThreads,
    screen,
    unReadMessagesCount,
  ]);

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

  const handleRequest = (payload: ApplyThreadsFilterBodyRequest) => {
    post({
      workspaceId: sellerWorkspaceId,
      body: payload,
      params: { sellerWorkspaceId },
    });
  };

  const areFiltersApplied = useMemo(
    () => hasAppliedFilters(restAppliedFilters),
    [restAppliedFilters]
  );

  useEffect(() => {
    if (
      !isEqual(appliedFilterRef.current, restAppliedFilters) &&
      areFiltersApplied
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
    } else {
      setFilteredCustomerThreads(customerThreads);
      setFilteredIssueThreads(issueThreads);
    }
  }, [
    areFiltersApplied,
    customerThreads,
    issueThreads,
    restAppliedFilters,
    screen,
  ]);

  useEffect(() => {
    if (response.isSuccess) {
      const filteredChannelIds = response.data?.map?.((item) => item.id) || [];
      if (response.originalArgs?.body?.channelType === 'C') {
        const filteredChannels = getFilteredData(
          filteredChannelIds,
          customerThreads
        );
        setFilteredCustomerThreads(filteredChannels);
      }
      if (
        response.originalArgs?.body?.channelType === ChannelTypeEnum.ISSUETHREAD
      ) {
        const filteredChannels = getFilteredData(
          filteredChannelIds,
          issueThreads
        );
        setFilteredIssueThreads(filteredChannels);
      }
    }
  }, [customerThreads, getFilteredData, issueThreads, response]);

  useEffect(() => {
    filterUnreadThreads();
  }, [filterUnreadThreads]);

  return {
    isLoading: response.isLoading,
    issueThreads: filteredIssueThreads,
    customerThreads: filteredCustomerThreads,
    groupThreads,
    closedIssueThreadsCount,
    areFiltersApplied,
  };
};

const buildPayloadForCustomerThread = (
  appliedFilters: AppliedFiltersData
): ApplyThreadsFilterBodyRequest => {
  const teamMember = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.TeamMembers
  ) as string[];
  const cfas = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.Cfa
  ) as string[];
  const divisions = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.Divisions
  ) as string[];
  const routesIds = getSelectedMobileFilterIds(
    appliedFilters,
    TreeFilterKeys.Routes
  ) as string[];
  const segmentsIds = getSelectedMobileFilterIds(
    appliedFilters,
    TreeFilterKeys.Segments
  ) as string[];

  const statusFilters =
    appliedFilters?.sectionFilter?.[SectionFilterKeys.Status] || [];

  return {
    channelType: 'C',
    teamMemberIds: teamMember,
    divisionIds: divisions,
    cfaIds: cfas,
    routes: routesIds,
    customerSegment: segmentsIds,
    customers: [],
    status: getCustomerStatusFilters(statusFilters),
  };
};

const getCustomerStatusFilters = (
  statusFilters: SectionAppliedItem[]
): ApplyThreadsFilterStatusRequest => {
  const filter: ApplyThreadsFilterStatusRequest = {
    invoice: [],
    payment: [],
    campaign: [],
    dispatch: [],
    order: [],
  };

  statusFilters.forEach(({ section, value }) => {
    filter[section as keyof ApplyThreadsFilterStatusRequest]?.push(value);
  });

  return filter;
};

const buildPayloadForIssueThread = (
  appliedFilters: AppliedFiltersData
): ApplyThreadsFilterBodyRequest => {
  const teamMember = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.TeamMembers
  ) as string[];
  const customers = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.Customers
  ) as string[];
  const transactionType = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.IssueType
  ) as string[];

  return {
    channelType: 'THT',
    teamMemberIds: teamMember,
    divisionIds: [],
    cfaIds: [],
    status: {
      transactionType,
    },
    customers,
  };
};
