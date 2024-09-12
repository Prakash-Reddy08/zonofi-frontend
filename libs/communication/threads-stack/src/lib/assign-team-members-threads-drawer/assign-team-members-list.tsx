import React, { useEffect, useMemo, useState } from 'react';
import { TableSkeleton } from '@zonofi/shared';
import {
  AssignedCustomer,
  CustomerListResponse,
  NotificationTypeEnum,
  PreviewWhatsAppSyncCustomer,
  PreviewWhatsAppSyncGroup,
  TeamMember,
  WhatsAppSyncCustomerStatus,
  WhatsAppSyncCustomerType,
  getWorkspaceId,
  useAppSelector,
  useCheckWhatsAppSyncStatusMutation,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetCustomerListQuery,
  useLazyPreviewWhatsAppSyncQuery,
  useSyncWhatsAppGroupsMutation,
} from '@zonofi/seller-rtk-store';
import { AssignTeamMembersHeader } from './assign-team-members-header';
import { AssignTeamMembersListLeft } from './assign-team-members-list-left';
import { AssignTeamMembersTable } from './assign-team-members-table';

// import { PreviewHeader } from './preview-header';
// import { PreviewList } from './preview-list';
// import { PreviewTable } from './preview-table';

function toTitleCase(str = '') {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

export const AssignTeamMembersList: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [selectedTeamMember, setSelectedTeamMember] =
    React.useState<TeamMember | null>(null);
  const [selectedCustomers, setSelectedCustomers] = React.useState<
    AssignedCustomer[]
  >([]);
  const [pageNo, setPageNo] = useState(1);
  const [customerSearchText, setCustomerSearchText] = useState('');

  const [hasMoreCustomers, setHasMoreCustomers] = useState(true);
  const [customerData, setCustomerData] = useState<AssignedCustomer[]>([]);
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [fetchCustomerList, fetchCustomerListResponse] =
    useLazyGetCustomerListQuery();
  const [customerAssignedTeamMembersMap, setCustomerAssignedTeamMembersMap] =
    useState({});

  const fetchTeams = () => {
    fetchTeamMembers({
      workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
  };

  const fetchCustomers = () => {
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: pageNo,
      pageSize: 20,
    };
    setPageNo(pageNo + 1);
    fetchCustomerList(payloadObj);
  };

  useEffect(() => {
    if (teamMembersResponse?.isSuccess && selectedTeamMember) {
      const findTM = teamMembersResponse?.data?.find(
        (item) => item.id === selectedTeamMember?.id
      );
      findTM && setSelectedTeamMember(findTM);
    }
    if (teamMembersResponse?.isSuccess) {
      let map = customerAssignedTeamMembersMap;
      teamMembersResponse?.data?.map((tm) => {
        if (tm?.teamCustomers) {
          tm?.teamCustomers?.map((tCustomer) => {
            //@ts-ignore
            if (!map[tCustomer?.id]) {
              //@ts-ignore
              map[tCustomer?.id] = [{ id: tm?.id, name: tm?.name }];
            } else {
              //@ts-ignore
              console.log('im here', map, tCustomer, tm);
              //@ts-ignore
              const newTeamMembersArray = map[tCustomer?.id];
              newTeamMembersArray.push({ id: tm?.id, name: tm?.name });
              const uniqueArray = newTeamMembersArray.filter(
                (obj, index, self) =>
                  index === self.findIndex((o) => o.id === obj.id)
              );
              //@ts-ignore
              map[tCustomer?.id] = uniqueArray;
            }
          });
        }
      });
      console.log(map, 'mai hu map');
      setCustomerAssignedTeamMembersMap({ ...map });
    }
  }, [teamMembersResponse]);

  useEffect(() => {
    if (fetchCustomerListResponse?.data?.customers?.length === 0) {
      setHasMoreCustomers(false);
    }
    if (
      fetchCustomerListResponse?.isSuccess &&
      fetchCustomerListResponse?.status === 'fulfilled'
    ) {
      const convertDataToAssignedCustomer: AssignedCustomer[] =
        fetchCustomerListResponse?.data.customers?.map((item) => ({
          customerCode: item?.customerCode || '',
          id: item?.id || '',
          name: item?.name || '',
          phone: item?.phone || '',
          state: item?.cityName || '',
          teamMemberId: '',
        })) || [];
      console.log(
        fetchCustomerListResponse,
        customerData,
        convertDataToAssignedCustomer,
        'DEBUG CUSTOMERS'
      );

      setCustomerData([...customerData, ...convertDataToAssignedCustomer]);
    }
  }, [fetchCustomerListResponse]);

  React.useEffect(() => {
    fetchTeams();
  }, []);

  React.useEffect(() => {
    fetchCustomers();
  }, []);

  //     if (
  //       fetchWhatsAppSyncPreviewResponse?.isSuccess &&
  //       fetchWhatsAppSyncPreviewResponse?.data?.groups?.length !== 0
  //     ) {
  //       setSelectedGroupName(
  //         fetchWhatsAppSyncPreviewResponse?.data?.groups?.[0]?.name
  //       );

  //       setSelectedGroupCustomers(
  //         fetchWhatsAppSyncPreviewResponse?.data?.groups
  //           ?.find((item, index) => index === 0)
  //           ?.customers?.map((item) => {
  //             return {
  //               title: item?.name,
  //               mobileNumber: item?.mobileNumber,
  //               status: '',
  //             };
  //           })
  //       );

  //       const temp = fetchWhatsAppSyncPreviewResponse?.data?.groups?.[0];
  //       if (temp) {
  //         checkSyncStatusAPICall(temp);
  //       }
  //     }
  //   }, [fetchWhatsAppSyncPreviewResponse]);

  //   useEffect(() => {
  //     if (checkSyncStatusResponse?.isSuccess) {
  //       let tempState: PreviewWhatsAppSyncCustomer[] = selectedGroupCustomers
  //         ? [...selectedGroupCustomers]
  //         : [];

  //       checkSyncStatusResponse?.data?.members?.forEach((customer) => {
  //         tempState = tempState?.map((x) => {
  //           if (`0${x?.mobileNumber}` === customer?.mobile) {
  //             return {
  //               ...x,
  //               status: customer?.status,
  //               type: customer?.type,
  //               subTitle:
  //                 customer?.companyName ??
  //                 customer?.employeeName ??
  //                 customer?.name,
  //             };
  //           }
  //           return x;
  //         });
  //       });

  //       setSelectedGroupCustomers(tempState);

  //       setSelectedUsers(
  //         tempState?.filter((item) => {
  //           return (
  //             !isUndefined(item?.title) ||
  //             item?.type === WhatsAppSyncCustomerType.TEAM
  //           );
  //         })
  //       );
  //     }
  //   }, [checkSyncStatusResponse]);

  //   useEffect(() => {
  //     if (syncGroupsResponse?.isSuccess) {
  //       const selectedGroup =
  //         fetchWhatsAppSyncPreviewResponse?.data?.groups?.find(
  //           (group) => group?.name === selectedGroupName
  //         );

  //       const title = selectedGroup?.isNew
  //         ? 'Channel Created!'
  //         : 'Channel Synced!';

  //       const message = selectedGroup?.isNew
  //         ? 'A new channel has been created in the WhatsApp folder.'
  //         : 'Channel has been synced/updated';

  //       triggerToast({
  //         title: title,
  //         body: message,
  //         orderId: '',
  //         inviteId: '',
  //         notificationType: NotificationTypeEnum.WAPPGROUPSYNCED,
  //         channelId: '',
  //         poFileId: '',
  //         orderType: '',
  //       });

  //       if (selectedGroup) {
  //         checkSyncStatusAPICall(selectedGroup);
  //       }
  //     }
  //   }, [syncGroupsResponse]);

  return (
    <div className="assign-team-member-main">
      <AssignTeamMembersHeader
        isLoading={false}
        selectedTeamMember={{
          name: selectedTeamMember?.name || '',
          customerCount: selectedTeamMember?.teamCustomers?.length || 0,
        }}
        teamMemberCount={2}
        customerSearchText={customerSearchText}
        setCustomerSearchText={setCustomerSearchText}
      />
      <div className="assign-team-member-main-content">
        <AssignTeamMembersListLeft
          salesMembers={
            teamMembersResponse?.data?.filter(
              (tm) => tm.userType === 'Sales'
            ) || []
          }
          teamMembers={
            teamMembersResponse?.data?.filter(
              (tm) => tm.userType === 'Member'
            ) || []
          }
          cfas={
            teamMembersResponse?.data?.filter((tm) => tm.userType === 'CFA') ||
            []
          }
          selectedMemberId={selectedTeamMember?.id || ''}
          isLoading={teamMembersResponse?.isLoading}
          onGroupSelected={(tm: TeamMember) => {
            setSelectedTeamMember(tm);
          }}
        />
        <div className="assign-team-member-details">
          {/* {fetchWhatsAppSyncPreviewResponse?.isFetching ||
          fetchWhatsAppSyncPreviewResponse?.isLoading ? (
            <TableSkeleton columnCount={3} />
          ) : ( */}
          <AssignTeamMembersTable
            customersList={selectedTeamMember?.teamCustomers || []}
            selectedCustomers={selectedCustomers}
            setSelectedCustomers={setSelectedCustomers}
            teamMembers={teamMembersResponse?.data || []}
            isReassignAPILoading={false}
            selectedTeamMemberId={selectedTeamMember?.id || ''}
            customerData={
              customerData.filter(
                (item) =>
                  !selectedTeamMember?.teamCustomers
                    ?.map((item) => item.id)
                    ?.includes(item?.id)
              ) ?? []
            }
            updateName={() => {}}
            onSubmit={() => {}}
            handleLoadMoreCustomers={() => {
              fetchCustomers();
            }}
            isFetchingCustomers={
              fetchCustomerListResponse?.isLoading ||
              fetchCustomerListResponse?.isFetching
            }
            fetchCustomersResponseData={fetchCustomerListResponse?.data}
            hasMoreCustomers={hasMoreCustomers}
            //@ts-ignore
            customerAssignedTeamMembersMap={customerAssignedTeamMembersMap}
            customerSearchText={customerSearchText}
            setCustomerSearchText={setCustomerSearchText}
          />
          {/* )} */}
        </div>
      </div>
    </div>
  );
};
