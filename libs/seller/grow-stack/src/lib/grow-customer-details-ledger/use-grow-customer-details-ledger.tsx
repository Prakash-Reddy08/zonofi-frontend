import {
  CustomerSearchCFA,
  CustomerSearchResponse,
  getWorkspaceId,
  useAppSelector,
  useAssignTeamMemberOrCustomerMutation,
  useDeleteTeamMemberOrCustomerMutation,
  useLazyGetAllGroupsQuery,
  useLazyGetAllLocationsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetLedgerTrailBalanceSummaryQuery,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoAvatar } from '@zonofi/zo-components';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
  const [getAllCfasAPI, getAllCfasAPIRespose] = useLazyGetAllLocationsQuery();
  const [fetchTeamMembersAPI, fetchTeamMembersAPIResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [assignMemToCustomerAPI, assignMemToCustomerAPIResponse] =
    useAssignTeamMemberOrCustomerMutation();
  const [removeMemFromCustomerAPI, removeMemFromCustomerAPIResponse] =
    useDeleteTeamMemberOrCustomerMutation();
  const [updateCustomerAPI, updateCustomerAPIResponse] =
    useOrgsUpdateCustomersMutation();

  const onSelectCFA = (cfaIds: string[]) => {
    let cfas = getAllCfasAPIRespose?.data?.cfas?.filter((cfa) => {
      return cfaIds?.some((id) => cfa?.id === id);
    });

    console.log('cfaIds: ', cfaIds);
    console.log('cfas: ', cfas);

    console.log(
      'customerId || customerData?.inviteId: ',
      customerId || customerData?.inviteId
    );

    if (cfas?.length !== 0) {
      updateCustomerAPI({
        body: {
          customerDetails: {},
          phone: customerData?.invite?.phone,
          cfa: cfas?.map((c) => {
            return {
              cfaCode: c?.fulfillmentLocationCode,
              divisionCodes: c?.divisionData?.map((d) => {
                return {
                  code: d?.code,
                };
              }),
              salesOrg: '',
            };
          }),
          inviteId: customerId || customerData?.inviteId,
        },
        workspaceId: workspaceId,
        inviteId: customerId || customerData?.inviteId,
      });
    }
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

    if (membersToRemove && membersToRemove?.length !== 0) {
      removeMemFromCustomerAPI({
        workspaceId: workspaceId,
        customerIds: customerId ? [customerId] : [],
        teamMemberIds: [...membersToRemove],
      });
    }
    if (newMembers && newMembers?.length !== 0) {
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

  const onOpenCFAs = () => {
    getAllCfasAPI({
      workspaceId: workspaceId,
      isActive: true,
      includeDivisionData: true,
      pageNo: 1,
      pageSize: 100,
    });
  };

  const onOpenTeamMembers = useCallback(() => {
    fetchTeamMembersAPI({
      workspaceId: workspaceId,
      includeInactive: false,
      includePendingInvites: false,
      includeTeamCustomersMapping: true,
      page: 1,
      pageSize: 100,
      userType: ['TeamOwner', 'CFA', 'M'],
    });
  }, []);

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
        value: customerData?.name || '',
        disable: false,
      },
      {
        name: 'phone',
        label: 'Phone No.',
        value:
          (customerData?.invite?.phone && `+${customerData?.invite?.phone}`) ||
          '',
        disable: true,
      },
      {
        name: 'email',
        label: 'Email ID',
        value: customerData?.email || '',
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
        onDelete: refreshCustomerData,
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
            info: i?.mobile ? `+${i?.mobile}` : undefined,
            avatar: <ZoAvatar title={i?.name} />,
          };
        }),
        options:
          fetchTeamMembersAPIResponse?.data?.data?.map((i) => {
            return {
              label: i?.name,
              val: i?.id,
              info: i?.mobile ? `+${i?.mobile}` : undefined,
              avatar: <ZoAvatar title={i?.name} />,
            };
          }) || [],
        isLoadingOptions:
          fetchTeamMembersAPIResponse?.isLoading ||
          fetchTeamMembersAPIResponse?.isFetching,
      },
      {
        name: 'cfa',
        label: "CFA's/Divisions",
        onBlur: onSelectCFA,
        onOpen: onOpenCFAs,
        isUpdatingVal: updateCustomerAPIResponse?.isLoading,
        folders: [],
        groups: [],
        value: customerData?.cfa?.map((i) => {
          return {
            label: i?.name,
            val: i?.id,
            info: 'CFA',
            icon: SHARED_SVGS.LocationPinCircle,
          };
        }),
        options:
          getAllCfasAPIRespose?.data?.cfas
            ?.filter((c) => c?.divisionData?.length !== 0)
            ?.map((i) => {
              return {
                label: i?.supplierName,
                val: i?.id,
                info: i?.fulfillmentLocationCode,
                icon: SHARED_SVGS.LocationPinCircle,
              };
            }) || [],
        isLoadingOptions:
          getAllCfasAPIRespose?.isLoading || getAllCfasAPIRespose?.isFetching,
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
      onOpenCFAs,
      onSelectCFA,
      getAllCfasAPIRespose,
      updateCustomerAPIResponse,
      customerId,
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
      removeMemFromCustomerAPIResponse?.isSuccess ||
      updateCustomerAPIResponse?.isSuccess
    ) {
      refreshCustomerData();
    }
  }, [
    assignMemToCustomerAPIResponse,
    updateCustomerAPIResponse,
    removeMemFromCustomerAPIResponse,
  ]);

  useEffect(() => {
    if (
      assignMemToCustomerAPIResponse?.isError ||
      removeMemFromCustomerAPIResponse?.isError ||
      updateCustomerAPIResponse?.isError
    ) {
    }
  }, [
    assignMemToCustomerAPIResponse,
    updateCustomerAPIResponse,
    removeMemFromCustomerAPIResponse,
  ]);

  console.log('assignedInfoMap: ', assignedInfoMap);

  return {
    ledgerMap,
    infoMap,
    assignedInfoMap,
    isLoadingLedger,
  };
};
