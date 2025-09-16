import {
  CustomerSearchResponse,
  getWorkspaceId,
  useAppSelector,
  useAssignTeamMemberOrCustomerMutation,
  useDeleteTeamMemberOrCustomerMutation,
  useLazyGetAllGroupsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetLedgerTrailBalanceSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useGrowCustomerDetailsLedger = ({
  customerData,
  refreshCustomerData,
}: {
  customerData: CustomerSearchResponse;
  refreshCustomerData: () => void;
}) => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchLedgerSummaryAPI, fetchLedgerSummaryAPIResponse] =
    useLazyGetLedgerTrailBalanceSummaryQuery();
  const [getAllSegmentsAPI, getAllSegmentsAPIResponse] =
    useLazyGetAllGroupsQuery();
  const [getAllRoutesAPI, getAllRoutesAPIResponse] = useLazyGetAllGroupsQuery();
  const [fetchTeamMembersAPI, fetchTeamMembersAPIResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [assignMemToCustomerAPI, assignMemToCustomerAPIResponse] =
    useAssignTeamMemberOrCustomerMutation();
  const [removeMemFromCustomerAPI, removeMemFromCustomerAPIResponse] =
    useDeleteTeamMemberOrCustomerMutation();

  const onSelectSegments = (segments: string[]) => {
    console.log('segments: ', segments);
  };

  const onSelectRoutes = (routes: string[]) => {
    console.log('routes: ', routes);
  };

  const onSelectTeamMember = (memberIds: string[]) => {
    console.log('memberIds: ', memberIds);

    let membersToRemove = customerData?.teamMembers
      ?.filter(
        (teamMember) => !memberIds?.some((memId) => memId === teamMember?.id)
      )
      ?.map((i) => i?.id);
    let newMembers = memberIds?.filter(
      (memId) =>
        !customerData?.teamMembers?.some(
          (teamMember) => memId === teamMember?.id
        )
    );
    console.log('membersToRemove: ', membersToRemove);
    console.log('newMembers: ', newMembers);

    if (membersToRemove?.length !== 0) {
      removeMemFromCustomerAPI({
        workspaceId: workspaceId,
        customerIds: customerId ? [customerId] : [],
        teamMemberIds: [...membersToRemove],
      });
    }
    if (newMembers?.length !== 0) {
      assignMemToCustomerAPI({
        workspaceId: workspaceId,
        customerIds: customerId ? [customerId] : [],
        teamMemberIds: [...newMembers],
      });
    }
  };

  const onOpenSegments = () => {
    getAllSegmentsAPI({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['SEGMENT'],
    });
  };

  const onOpenRoutes = () => {
    getAllRoutesAPI({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['ROUTE'],
    });
  };

  const onOpenTeamMembers = () => {
    fetchTeamMembersAPI({
      workspaceId: workspaceId,
      includeInactive: false,
      includePendingInvites: false,
      includeTeamCustomersMapping: true,
      userType: ['TeamOwner', 'CFA', 'M'],
    });
  };

  const isLoadingLedger = useMemo(
    () =>
      fetchLedgerSummaryAPIResponse?.isLoading ||
      fetchLedgerSummaryAPIResponse?.isFetching,
    [fetchLedgerSummaryAPIResponse]
  );

  const infoMap = useMemo(
    () => [
      {
        name: 'name',
        label: 'Contact Name',
        value: customerData?.name || '-',
        disable: false,
      },
      {
        name: 'phone',
        label: 'Phone No.',
        value:
          (customerData?.invite?.phone &&
            `+91 ${customerData?.invite?.phone?.slice(3)}`) ||
          '-',
        disable: true,
      },
      {
        name: 'email',
        label: 'Email ID',
        value: customerData?.email || '-',
        disable: false,
      },
    ],
    [customerData]
  );

  const assignedInfoMap = useMemo(
    () => [
      {
        name: 'segments',
        label: 'Segments',
        onBlur: onSelectSegments,
        onOpen: onOpenSegments,
        isUpdatingVal: false,
        value: customerData?.segments?.map((i) => {
          return {
            label: i?.name,
            val: i?.id,
          };
        }),
        options: [
          {
            label: '',
            val: '',
          },
        ],
        groups: getAllSegmentsAPIResponse?.data?.[0]?.rootCustomerGroups,
        folders: getAllSegmentsAPIResponse?.data?.[0]?.folders,
        isLoadingOptions:
          getAllSegmentsAPIResponse?.isLoading ||
          getAllSegmentsAPIResponse?.isFetching,
      },
      {
        name: 'routes',
        label: 'Routes',
        onBlur: onSelectRoutes,
        onOpen: onOpenRoutes,
        isUpdatingVal: false,
        value: customerData?.routes?.map((i) => {
          return {
            label: i?.name,
            val: i?.id,
          };
        }),
        options: [
          {
            label: '',
            val: '',
          },
        ],
        groups: getAllRoutesAPIResponse?.data?.[0]?.rootCustomerGroups,
        folders: getAllRoutesAPIResponse?.data?.[0]?.folders,
        isLoadingOptions:
          getAllRoutesAPIResponse?.isLoading ||
          getAllRoutesAPIResponse?.isFetching,
      },
      {
        name: 'teamMember',
        label: 'Team Members',
        onBlur: onSelectTeamMember,
        onOpen: onOpenTeamMembers,
        isUpdatingVal:
          assignMemToCustomerAPIResponse?.isLoading ||
          removeMemFromCustomerAPIResponse?.isLoading,
        folders: [],
        groups: [],
        value: customerData?.teamMembers?.map((i) => {
          return {
            label: i?.name,
            val: i?.id,
          };
        }),
        options:
          fetchTeamMembersAPIResponse?.data?.data?.map((i) => {
            return {
              label: i?.name,
              val: i?.id,
            };
          }) || [],
        isLoadingOptions:
          fetchTeamMembersAPIResponse?.isLoading ||
          fetchTeamMembersAPIResponse?.isFetching,
      },
    ],
    [
      customerData,
      onOpenSegments,
      getAllSegmentsAPIResponse,
      onOpenRoutes,
      getAllRoutesAPIResponse,
      onOpenTeamMembers,
      onSelectTeamMember,
      assignMemToCustomerAPIResponse,
      removeMemFromCustomerAPIResponse,
    ]
  );

  const ledgerMap = useMemo(() => {
    return {
      credit: customerData?.grossCreditLimit,
      openingBal: fetchLedgerSummaryAPIResponse?.data?.openingBalance,
      outStandingBalance: fetchLedgerSummaryAPIResponse?.data?.netBalance,
    };
  }, [customerData, fetchLedgerSummaryAPIResponse]);

  useEffect(() => {
    fetchLedgerSummaryAPI({
      inviteId: customerId || '',
      startDate: '',
      endDate: '',
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    if (
      assignMemToCustomerAPIResponse?.isSuccess ||
      removeMemFromCustomerAPIResponse?.isSuccess
    ) {
      refreshCustomerData();
    }
  }, [assignMemToCustomerAPIResponse, removeMemFromCustomerAPIResponse]);

  console.log('assignedInfoMap: ', assignedInfoMap);

  return {
    ledgerMap,
    infoMap,
    assignedInfoMap,
    isLoadingLedger,
  };
};
