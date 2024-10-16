import {
  ChannelTypeEnum,
  getAppliedFilters,
  getSelectedFilterIds,
  getWorkspaceId,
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
  const [customerThreadIds, setCustomerThreads] = React.useState<string[]>([]);
  const [issueThreadIds, setIssueThreadIds] = React.useState<string[]>([]);
  const [post, response] = useApplyThreadsFilterMutation();

  React.useEffect(() => {
    const teamMember = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.threadTeamMembers
    );

    if (selectedThread === 'C') {
      const cfas = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.cfa
      );
      const status = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.status
      );
      const divisions = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.divisions
      );

      const getStatusFilterKeys = (key: string) => {
        return (
          status
            .filter((value) => value.toLowerCase().includes(key))
            .map((item) => item?.split(' ')?.[1]) || []
        );
      };

      const payload = {
        channelType: 'C',
        teamMemberIds: teamMember,
        divisionIds: divisions,
        cfaIds: cfas,
        status: {
          campaign: getStatusFilterKeys('campaign'),
          dispatch: getStatusFilterKeys('dispatch'),
          invoice: getStatusFilterKeys('invoice'),
          order: getStatusFilterKeys('order'),
          payment: getStatusFilterKeys('payment'),
          priceList: getStatusFilterKeys('priceList'),
        },
        customers: [],
      };

      post({
        workspaceId: sellerWorkspaceId,
        body: payload,
        params: {
          sellerWorkspaceId,
        },
      });
    }
    if (selectedThread === ChannelTypeEnum.ISSUETHREAD) {
      const customers = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.customerStatus
      );
      const issueStatus = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.issueThreadStatus
      );
      const transactionType = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.issueTransactionType
      );
      const payload = {
        channelType: 'THT',
        teamMemberIds: teamMember,
        divisionIds: [],
        cfaIds: [],
        status: [],
        issueStatus,
        transactionType,
        customers,
      };
      post({
        workspaceId: sellerWorkspaceId,
        body: payload,
        params: {
          sellerWorkspaceId,
        },
      });
    }
  }, [appliedFilters]);

  React.useEffect(() => {
    if (response.originalArgs?.body.channelType === 'C') {
      setCustomerThreads(response.data?.map((item) => item.id) || []);
    }
    if (
      response.originalArgs?.body.channelType === ChannelTypeEnum.ISSUETHREAD
    ) {
      setIssueThreadIds(response.data?.map((item) => item.id) || []);
    }
  }, [response]);

  return {
    data: response.data || [],
    isLoading: response.isLoading,
    issueThreadIds,
    customerThreadIds,
  };
};
