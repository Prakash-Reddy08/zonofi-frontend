import { AllInclusiveTable, SHARED_SVGS, WarningModal } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect, useState } from 'react';
import {
  ColumnConfig,
  ColumnKey,
  upsertChannel,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUser,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useRemoveChannelMemberMutation,
  RemoveChannelMemberRequest,
  ChannelCustomer,
  ChannelTeamMember,
  IssueRole,
} from '@zonofi/seller-rtk-store';
import { MenuItem, Select } from '@mui/material';

/* eslint-disable-next-line */
export interface ChannelDetailsMembersTableProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  customers: ChannelCustomer[];
  teamMembers: ChannelTeamMember[];
  type: string;
}
interface SelectedMember {
  type: string;
  id: string;
}

export const ChannelDetailsMembersTable: React.FC<
  ChannelDetailsMembersTableProps
> = ({ columnConfig, customers, teamMembers, type }) => {
  const columns = useReactTableCell(columnConfig);
  const [removeChannelMember, removeResponse] =
    useRemoveChannelMemberMutation();
  const userId = useAppSelector(getUser).id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const inviteId = useAppSelector(getUserData)?.inviteId;
  const channel = useAppSelector(getCurrentChannel);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<SelectedMember>({
    type: '',
    id: '',
  });

  useEffect(() => {
    if (removeResponse?.isSuccess) {
      const { customers, teamMembers } = channel;
      dispatch(
        upsertChannel({
          [channel.id]: {
            ...channel,
            customers: customers?.filter(
              (x) => x.inviteId !== selectedMember.id
            ),
            teamMembers: teamMembers?.filter(
              (x) => x.inviteId !== selectedMember.id
            ),
          },
        })
      );
      setOpenWarningModal(false);
    } else {
      setOpenWarningModal(false);
    }
  }, [removeResponse]);

  const removeMember = (type: string, id: string) => {
    const payload: RemoveChannelMemberRequest = {
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      showToast: true,
      customerIds: [],
      memberIds: [],
      inviteId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    };
    if (type === 'customers') {
      removeChannelMember({ ...payload, customerIds: [id] });
    } else {
      removeChannelMember({ ...payload, memberIds: [id] });
    }
  };

  const getDropdownOptions = (isAssigned: boolean) => {
    if (isAssigned) {
      return [{ name: 'Unassign', value: 'unassign' }];
    } else {
      return [{ name: 'Assign', value: 'assign' }];
    }
  };

  const data = () => {
    if (type === 'customer') {
      if (customers) {
        return customers?.map((item) => {
          return {
            customerName: {
              companyName: item?.name,
              textOverflowLimit: 18,
              onClick: () => {},
            },
            customerCode: item.distributorCode,
            city: item.cityName || '-',
            state: item.stateName,
            action:
              channel?.channelRole === 'ADMIN' ? (
                <img
                  src={SHARED_SVGS.DeleteIcon}
                  alt=""
                  style={{ marginLeft: 12, height: 16, cursor: 'pointer' }}
                  onClick={() => {
                    setSelectedMember({
                      id: item?.inviteId,
                      type: 'customers',
                    });
                    setOpenWarningModal(true);
                  }}
                />
              ) : (
                <></>
              ),
          };
        });
      }
    } else {
      if (teamMembers) {
        return teamMembers?.map((item) => {
          return {
            teamMemberName: {
              companyName: item?.employeeName,
              textOverflowLimit: 18,
              onClick: () => {},
            },
            type: item?.teamMemberRole
              ?.map((x: { title: string }) => x?.title)
              .join(', '),
            city: item?.cityName || '-',
            state: item?.stateName,
            role: item.role === 'ADMIN' ? 'Admin' : 'Member',
            roleInThread: (
              <Select
                displayEmpty
                disabled={false}
                value={''}
                onChange={(e) => {
                  // handleChangeMemberRole(e.target.value, item.id);
                }}
                SelectDisplayProps={{
                  style: {
                    width: '150px',
                    backgroundColor: '#F7F7F7',
                    padding: '6px 8px 6px 8px',
                  },
                }}
                placeholder="Role"
                inputProps={{ 'aria-label': 'Without label' }}
              >
                {getDropdownOptions(
                  item?.issueRole === IssueRole.ASSIGNED
                )?.map((roleOption) => (
                  <MenuItem key={roleOption?.name} value={roleOption?.value}>
                    <>{roleOption.name}</>
                  </MenuItem>
                ))}
              </Select>
            ),
            action:
              channel?.channelRole === 'ADMIN' ||
              channel?.channelRole === 'CUSTOMERADMIN' ? (
                <img
                  src={SHARED_SVGS.DeleteIcon}
                  alt=""
                  style={{ marginLeft: 12, height: 16, cursor: 'pointer' }}
                  onClick={() => {
                    setOpenWarningModal(true);

                    setSelectedMember({
                      ...{
                        id: item?.inviteId,
                        type: 'teamMember',
                      },
                    });
                  }}
                />
              ) : (
                <></>
              ),
          };
        });
      }
    }
    return [];
  };

  return (
    <>
      <AllInclusiveTable columns={columns} data={data()} />
      <WarningModal
        open={openWarningModal}
        heading={'Warning'}
        content={'Do you want to remove this user?'}
        primaryButton={{
          text: 'Cancel',
          onPress: () => setOpenWarningModal(false),
        }}
        onClose={() => setOpenWarningModal(false)}
        cancelButton={{
          text: 'Yes',
          onPress: () => removeMember(selectedMember?.type, selectedMember?.id),
        }}
      />
    </>
  );
};

export default ChannelDetailsMembersTable;
