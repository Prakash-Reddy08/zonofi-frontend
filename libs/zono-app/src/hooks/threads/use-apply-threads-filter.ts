import {
  ApplyThreadsFilterBodyRequest,
  BooleanInputItemOptions,
  ChannelDetails,
  ChannelTypeEnum,
  FilterInputs,
  getAppliedFilters,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  getSelectedFilterIds,
  getUnreadMesssageCount,
  getWorkspaceId,
  IssueStatus,
  ListInputItemOptions,
  useApplyThreadsFilterMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
interface Params {
  selectedThread: ChannelTypeEnum | 'C';
}
export const useApplyThreadsFilter = ({ selectedThread }: Params) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const unreadFilter =
    appliedFilters?.booleanInputItem?.[BooleanInputItemOptions.UnreadMessages];
  const [post, response] = useApplyThreadsFilterMutation();
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const customerThreads = Object.values(useAppSelector(getCustomerThreads));
  const allIssueThreads = Object.values(useAppSelector(getIssueThreads));
  const closedIssueThreadsCount = React.useMemo(
    () =>
      allIssueThreads?.filter((th) => th?.issueStatus === IssueStatus.CLOSED)
        ?.length || 0,
    [allIssueThreads]
  );

  const issueThreads = allIssueThreads.filter(
    (thread) =>
      thread.issueStatus !== IssueStatus.CLOSED || thread.unreadCount > 0
  );
  const groupThreads = Object.values(useAppSelector(getGroupThreads))?.map(
    (thread) => ({
      ...thread,
      unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
    })
  );

  const [filterCustomerThread, setFilterCustomerThread] =
    React.useState<ChannelDetails[]>(customerThreads);
  const [filterIssueThread, setFilterIssueThread] =
    React.useState<ChannelDetails[]>(issueThreads);
  const [filterGroupThread, setFilterGroupThread] =
    React.useState<ChannelDetails[]>(groupThreads);

  const handlePost = (payload: ApplyThreadsFilterBodyRequest) => {
    post({
      workspaceId: sellerWorkspaceId,
      body: payload,
      params: { sellerWorkspaceId },
    });
  };

  React.useEffect(() => {
    if (selectedThread === 'C') {
      const payload = buildCustomerThreadPayload(appliedFilters);
      handlePost(payload);
    }
    if (selectedThread === ChannelTypeEnum.ISSUETHREAD) {
      const payload = buildIssueThreadPayload(appliedFilters);
      handlePost(payload);
    }
  }, [appliedFilters]);

  React.useEffect(() => {
    if (response.originalArgs?.body?.channelType === 'C') {
      const filterArray = response.data || [];
      const filterData = customerThreads
        .filter((thread) => filterArray.find(({ id }) => id === thread.id))
        .filter((thread) =>
          unreadFilter ? (thread.unreadCount as number) > 0 : true
        );

      setFilterCustomerThread(filterData);
    }
    if (
      response.originalArgs?.body?.channelType === ChannelTypeEnum.ISSUETHREAD
    ) {
      const filterArray = response.data || [];
      const filterData = issueThreads
        .filter((thread) => filterArray.find(({ id }) => id === thread.id))
        .filter((thread) =>
          unreadFilter ? (thread.unreadCount as number) > 0 : true
        );
      setFilterIssueThread(filterData);
    }

    if (
      response.originalArgs?.body?.channelType === ChannelTypeEnum.GROUPTHREAD
    ) {
      const filterData = groupThreads.filter((thread) =>
        unreadFilter ? (thread.unreadCount as number) > 0 : true
      );
      setFilterGroupThread(filterData);
    }
  }, [response]);
  console.log('response => ', response.isLoading);
  return React.useMemo(
    () => ({
      isLoading: response.isLoading,
      issueThreads: filterIssueThread,
      customerThreads: filterCustomerThread,
      groupThreads: filterGroupThread,
      closedIssueThreadsCount,
    }),
    [
      response.isLoading,
      filterIssueThread,
      filterCustomerThread,
      filterGroupThread,
      closedIssueThreadsCount,
    ]
  );
};

const getStatusFilterKeys = (status: string[], key: string): string[] =>
  status
    .filter((value) => value.toLowerCase().includes(key))
    .map((item) => item.split(' ')?.[1]) || [];

// Payload builder for customer thread
const buildCustomerThreadPayload = (appliedFilters: FilterInputs) => {
  const teamMember = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadTeamMembers
  );
  const cfas = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadStatus
  );
  const divisions = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.divisions
  );

  return {
    channelType: 'C',
    teamMemberIds: teamMember,
    divisionIds: divisions,
    cfaIds: cfas,
    status: {
      campaign: getStatusFilterKeys(status, 'campaign'),
      dispatch: getStatusFilterKeys(status, 'dispatch'),
      invoice: getStatusFilterKeys(status, 'invoice'),
      order: getStatusFilterKeys(status, 'order'),
      payment: getStatusFilterKeys(status, 'payment'),
      priceList: getStatusFilterKeys(status, 'priceList'),
    },
    customers: [],
  };
};

// Payload builder for issue thread
const buildIssueThreadPayload = (appliedFilters: FilterInputs) => {
  const teamMember = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadTeamMembers
  );
  const customers = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.customers
  );
  const issueStatus = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadStatus
  );
  const transactionType = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.issueType
  );

  return {
    channelType: 'THT',
    teamMemberIds: teamMember,
    divisionIds: [],
    cfaIds: [],
    status: [],
    issueStatus,
    transactionType,
    customers,
  };
};
