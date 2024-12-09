import {
  ApplyThreadsFilterBodyRequest,
  BooleanInputItemOptions,
  ChannelTypeEnum,
  getAppliedFilters,
  getClosedIssueThreads,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  getUnreadMesssageCount,
  getWorkspaceId,
  useApplyThreadsFilterMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  buildCustomerThreadPayload,
  buildIssueThreadPayload,
  checkIfAnyCustomerFilterApplied,
  checkIfAnyIssueFilterApplied,
} from './helper';
import { isEqual } from 'lodash';

interface Params {
  selectedThread: ChannelTypeEnum | 'C';
}
export const useApplyThreadsFilter = ({ selectedThread }: Params) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const appliedFilterRef = React.useRef(appliedFilters);
  const unreadFilter =
    appliedFilters?.booleanInputItem?.[BooleanInputItemOptions.UnreadMessages];
  const [post, response] = useApplyThreadsFilterMutation();
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const closedIssueThreadsCount = Object.values(
    useAppSelector(getClosedIssueThreads)
  ).length;
  const [customerFilterIds, setCustomerFilterIds] = React.useState<string[]>(
    []
  );
  const [issueFilterIds, setIssueFilterIds] = React.useState<string[]>([]);
  const [isAnyIssueFilter, setIsAnyIssueFilter] =
    React.useState<boolean>(false);
  const [isAnyCustomerFilter, setIsAnyCustomerFilter] =
    React.useState<boolean>(false);
  const customerThreads = Object.values(useAppSelector(getCustomerThreads))
    .filter((thread) =>
      isAnyCustomerFilter
        ? customerFilterIds.find((id) => id === thread.id)
        : true
    )
    .filter((thread) =>
      unreadFilter ? unReadMessagesCount?.[thread?.id]?.count > 0 : true
    );

  const issueThreads = Object.values(useAppSelector(getIssueThreads))
    .filter((thread) =>
      isAnyIssueFilter ? issueFilterIds.find((id) => id === thread.id) : true
    )
    .filter((thread) =>
      unreadFilter ? unReadMessagesCount?.[thread?.id]?.count > 0 : true
    );

  const groupThreads = Object.values(useAppSelector(getGroupThreads)).filter(
    (thread) =>
      unreadFilter ? unReadMessagesCount?.[thread?.id]?.count > 0 : true
  );

  const handlePost = (payload: ApplyThreadsFilterBodyRequest) => {
    post({
      workspaceId: sellerWorkspaceId,
      body: payload,
      params: { sellerWorkspaceId },
    });
  };

  React.useEffect(() => {
    if (!isEqual(appliedFilterRef.current, appliedFilters)) {
      appliedFilterRef.current = appliedFilters;

      if (selectedThread === 'C') {
        const payload = buildCustomerThreadPayload(appliedFilters);
        handlePost(payload);
      }
      if (selectedThread === ChannelTypeEnum.ISSUETHREAD) {
        const payload = buildIssueThreadPayload(appliedFilters);
        handlePost(payload);
      }
    }
  }, [appliedFilters, selectedThread]);

  React.useEffect(() => {
    if (response.isSuccess) {
      if (response.originalArgs?.body?.channelType === 'C') {
        setCustomerFilterIds(response.data?.map?.((item) => item.id) || []);
      }
      if (
        response.originalArgs?.body?.channelType === ChannelTypeEnum.ISSUETHREAD
      ) {
        setIssueFilterIds(response.data?.map?.((item) => item.id) || []);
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
