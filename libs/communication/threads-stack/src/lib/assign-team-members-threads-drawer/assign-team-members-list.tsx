import React, { useEffect, useMemo, useState } from 'react';
import { TableSkeleton } from '@zonofi/shared';
import {
  NotificationTypeEnum,
  PreviewWhatsAppSyncCustomer,
  PreviewWhatsAppSyncGroup,
  WhatsAppSyncCustomerStatus,
  WhatsAppSyncCustomerType,
  getWorkspaceId,
  useAppSelector,
  useCheckWhatsAppSyncStatusMutation,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyPreviewWhatsAppSyncQuery,
  useSyncWhatsAppGroupsMutation,
} from '@zonofi/seller-rtk-store';
import { AssignTeamMembersHeader } from './assign-team-members-header';
import { AssignTeamMembersListLeft } from './assign-team-members-list-left';
import { AssignTeamMembersTable } from './assign-team-members-table';

// import { PreviewHeader } from './preview-header';
// import { PreviewList } from './preview-list';
// import { PreviewTable } from './preview-table';
import { isUndefined } from 'lodash';
import { triggerToast } from '@zonofi/seller-design-system';

export const AssignTeamMembersList: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [selectedGroupCustomers, setSelectedGroupCustomers] =
    useState<PreviewWhatsAppSyncCustomer[]>();
  const [selectedGroupName, setSelectedGroupName] = useState<string>('');
  const [selectedUsers, setSelectedUsers] = useState<
    PreviewWhatsAppSyncCustomer[]
  >([]);

  const [fetchTeamMembers, teamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();

  const fetchTeams = () => {
    fetchTeamMembers({
      workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
  };

  React.useEffect(() => {
    fetchTeams();
  }, []);

  const onGroupSelected = (group: PreviewWhatsAppSyncGroup) => {
    setSelectedGroupName(group?.name);
    setSelectedUsers([]);
    setSelectedGroupCustomers(
      group?.customers?.map((item) => {
        return {
          title: item?.name,
          mobileNumber: item?.mobileNumber,
          status: '',
        };
      })
    );
    if (selectedGroupName) {
      //   checkSyncStatusAPICall(group);
    }
  };

  const onCheck = (item: PreviewWhatsAppSyncCustomer) => {
    if (selectedUsers?.find((i) => i?.mobileNumber === item?.mobileNumber)) {
      setSelectedUsers((prevState) => {
        return [
          ...(prevState?.filter(
            (i) => i?.mobileNumber !== item?.mobileNumber
          ) || []),
        ];
      });
    } else {
      setSelectedUsers((prevState) => {
        return [...prevState, item];
      });
    }
  };

  //   useEffect(() => {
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
    <div className="sync-wapp-groups-main">
      <AssignTeamMembersHeader
        isLoading={false}
        selectedTeamMember={{ name: 'Test', customerCount: 23 }}
        teamMemberCount={2}
      />
      <div className="sync-wapp-groups-main-content">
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
          selectedMemberId={''}
          isLoading={teamMembersResponse?.isLoading}
          onGroupSelected={() => {}}
        />
        <div className="sync-wapp-groups-details">
          {/* {fetchWhatsAppSyncPreviewResponse?.isFetching ||
          fetchWhatsAppSyncPreviewResponse?.isLoading ? (
            <TableSkeleton columnCount={3} />
          ) : ( */}
          <AssignTeamMembersTable
            customersList={[]}
            selectedCustomers={[]}
            setSelectedCustomers={() => {}}
            isReassignAPILoading={false}
            updateName={() => {}}
            onCheck={() => {}}
            onSubmit={() => {}}
          />
          {/* )} */}
        </div>
      </div>
    </div>
  );
};
