import {
  CustomerSearchResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetLedgerTrailBalanceSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useGrowCustomerDetailsLedger = ({
  customerData,
}: {
  customerData: CustomerSearchResponse;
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

  const onOpenSegments = () => {
    getAllSegmentsAPI({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['DYNAMIC_SEGMENT'],
      pageNo: 1,
      pageSize: 10,
    });
  };

  const onOpenRoutes = () => {
    getAllRoutesAPI({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes: ['ROUTE'],
      pageNo: 1,
      pageSize: 10,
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
        value: customerData?.segments?.map((i) => {
          return {
            label: i?.name,
            val: i?.id,
          };
        }),
        options:
          getAllSegmentsAPIResponse?.data?.[0]?.rootCustomerGroups?.map((i) => {
            return {
              label: i?.name,
              val: i?.id,
            };
          }) || [],
        onOpen: onOpenSegments,
        isLoading:
          getAllSegmentsAPIResponse?.isLoading ||
          getAllSegmentsAPIResponse?.isFetching,
      },
      {
        name: 'routes',
        label: 'Routes',
        value: customerData?.routes?.map((i) => {
          return {
            label: i?.name,
            val: i?.id,
          };
        }),
        options:
          getAllRoutesAPIResponse?.data?.[0]?.rootCustomerGroups?.map((i) => {
            return {
              label: i?.name,
              val: i?.id,
            };
          }) || [],
        onOpen: onOpenRoutes,
        isLoading:
          getAllRoutesAPIResponse?.isLoading ||
          getAllRoutesAPIResponse?.isFetching,
      },
      {
        name: 'teamMember',
        label: 'Team Member',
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
        onOpen: onOpenTeamMembers,
        isLoading:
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

  console.log('assignedInfoMap: ', assignedInfoMap);

  return { ledgerMap, infoMap, assignedInfoMap, isLoadingLedger };
};
