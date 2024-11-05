import {
  ApplyThreadsFilterBodyRequest,
  BooleanInputItemOptions,
  ChannelTypeEnum,
  getAppliedFilters,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  getUnreadMesssageCount,
  getWorkspaceId,
  IssueStatus,
  useApplyThreadsFilterMutation,
  useAppSelector
} from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  buildCustomerThreadPayload,
  buildIssueThreadPayload,
  checkIfAnyCustomerFilterApplied,
  checkIfAnyIssueFilterApplied,
} from './helper';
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
  const allIssueThreads = Object.values(useAppSelector(getIssueThreads));
  // const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const [customerFilterIds, setCustomerFilterIds] = React.useState<string[]>(
    []
  );
  const [issueFilterIds, setIssueFilterIds] = React.useState<string[]>([]);
  const [isAnyIssueFilter, setIsAnyIssueFilter] =
    React.useState<boolean>(false);
  const [isAnyCustomerFilter, setIsAnyCustomerFilter] =
    React.useState<boolean>(false);
  // const [groupFilterIds, setGroupFilterIds] = React.useState<string[]>([]);
  const customerThreads = Object.values(useAppSelector(getCustomerThreads))
    .filter((thread) =>
      isAnyCustomerFilter
        ? customerFilterIds.find((id) => id === thread.id)
        : true
    )
    .filter((thread) =>
      unreadFilter ? (thread.unreadCount as number) > 0 : true
    );

  const closedIssueThreadsCount = React.useMemo(
    () =>
      allIssueThreads?.filter((th) => th?.issueStatus === IssueStatus.CLOSED)
        ?.length || 0,
    [allIssueThreads]
  );

  const issueThreads = React.useMemo(
    () =>
      allIssueThreads
        .filter(
          (thread) =>
            thread.issueStatus !== IssueStatus.CLOSED || thread.unreadCount > 0
        )
        .filter((thread) =>
          isAnyIssueFilter
            ? issueFilterIds.find((id) => id === thread.id)
            : true
        )
        .filter((thread) =>
          unreadFilter ? (thread.unreadCount as number) > 0 : true
        ),
    [issueFilterIds, allIssueThreads, isAnyIssueFilter, unreadFilter]
  );

  const groupThreads = Object.values(useAppSelector(getGroupThreads))
    ?.map((thread) => ({
      ...thread,
      unreadCount: unReadMessagesCount?.get(thread.id)?.count || 0,
    }))
    .filter((thread) =>
      unreadFilter ? (thread.unreadCount as number) > 0 : true
    );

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
    if (response.isSuccess) {
      if (response.originalArgs?.body?.channelType === 'C') {
        setCustomerFilterIds(response.data?.map((item) => item.id) || []);
      }
      if (
        response.originalArgs?.body?.channelType === ChannelTypeEnum.ISSUETHREAD
      ) {
        setIssueFilterIds(response.data?.map((item) => item.id) || []);
      }
    }
  }, [response]);

  React.useEffect(() => {
    const isCustomerFilterApplied =
      checkIfAnyCustomerFilterApplied(appliedFilters);
    const isIssueFilterApplied = checkIfAnyIssueFilterApplied(appliedFilters);
    setIsAnyIssueFilter(isIssueFilterApplied);
    setIsAnyCustomerFilter(isCustomerFilterApplied);
  }, [appliedFilters]);
  return {
    isLoading: response.isLoading,
    issueThreads,
    customerThreads,
    groupThreads,
    closedIssueThreadsCount,
  };
};
