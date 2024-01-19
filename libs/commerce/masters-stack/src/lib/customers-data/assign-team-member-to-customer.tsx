import React, { useEffect } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, AssignAction } from '@zonofi/shared';
import {
  TeamMember,
  getWorkspaceId,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  useLazyGetAssignedMembersListQuery,
} from '@zonofi/seller-rtk-store';
import { AddMemberButton } from '@zonofi/seller-design-system';

interface Props {
  actionType?: 'Remove' | 'Assign';
  customerId: string;
}
const teamMemberColumnConfig = {
  member: {
    name: 'Members',
    field: 'avatarNameStatus',
  },
  role: { name: 'Roles' },
  assignedCustomers: {
    name: 'Assigned Customers',
  },
  action: {
    name: '',
  },
};

export const AssignTeamMemberToCustomer: React.FC<Props> = ({
  actionType = 'Remove',
  customerId,
}) => {
  // @ts-ignore
  const addActionTableConfig = useReactTableCell(teamMemberColumnConfig);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyFilterTeamMembersListQuery();
  const [fetchAssignedMemberList, assignedMemberListResponse] =
    useLazyGetAssignedMembersListQuery();

  const getAssignedMemberList = () => {
    fetchAssignedMemberList({
      workspaceId,
      customerId,
      includeTeamCustomersMapping: true,
    });
  };

  const getTeamMembers = () => {
    fetchTeamMembers({
      workspaceId,
      includeInactive: false,
      includePendingInvites: false,
    });
  };

  useEffect(() => {
    if (actionType === 'Assign') {
      getTeamMembers();
    }
  }, [actionType, customerId]);

  useEffect(() => {
    if (customerId && actionType === 'Remove') {
      getAssignedMemberList();
    }
  }, [actionType, customerId]);

  const getRowCellDataMap = (teamInvitesList: TeamMember[]) =>
    teamInvitesList.map((item: TeamMember) => {
      return {
        member: {
          companyName: item.name,
          profilePic: item.profilePic,
          onClick: () => {},
          textOverflowLimit: 40,
          isHyperLink: false,
        },
        role: item?.teamMemberRole?.map((x) => x?.title).join(', '),
        assignedCustomers: 0,
        action: (
          <AddMemberButton
            fetchAssignedList={getAssignedMemberList}
            fetchAllList={getTeamMembers}
            type={AssignAction.TO_CUSTOMER}
            customerId={customerId}
            teamMemberId={item.id}
            actionType={
              actionType === 'Remove'
                ? 'Remove'
                : item.teamCustomers?.includes(customerId)
                ? 'Delete'
                : 'Add'
            }
          />
        ),
      };
    });

  const data = React.useMemo(
    () =>
      (actionType === 'Remove'
        ? assignedMemberListResponse?.data?.data
        : teamMembersResponse?.data) ?? [],
    [actionType, assignedMemberListResponse, teamMembersResponse]
  );
  return (
    <AllInclusiveTable
      data={getRowCellDataMap(data) ?? []}
      columns={addActionTableConfig}
    />
  );
};
