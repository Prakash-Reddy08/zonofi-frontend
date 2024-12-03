import {
  AllInclusiveTable,
  SHARED_SVGS,
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';
import { Toast } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import AssignTeamMember from '../assign-tem-member-role/assign-team-member-role';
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
  useAddChannelMemberMutation,
} from '@zonofi/seller-rtk-store';
import { MenuItem, Select, Switch } from '@mui/material';
import { styled } from '@mui/system';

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
  const { theme } = useContext(ThemeContext);
  const columns = useReactTableCell(columnConfig);
  const [removeChannelMember, removeResponse] =
    useRemoveChannelMemberMutation();
  const userId = useAppSelector(getUser).id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [toast, setToast] = useState(false);
  const [toastObj, setObj] = useState({
    title: '',
    description: '',
  });

  const inviteId = useAppSelector(getUserData)?.inviteId;
  const channel = useAppSelector(getCurrentChannel);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<SelectedMember>({
    type: '',
    id: '',
  });

  const [updateChannelMemberRole, updateChannelMemberRoleResponse] =
    useAddChannelMemberMutation();

  const unassignMemberToChannel = (teamMemberInvite: string, name: string) => {
    updateChannelMemberRole({
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      showToast: true,
      members: [
        {
          id: teamMemberInvite,
          issueRole: IssueRole.WATCHER,
        },
      ],
      inviteId,
      sellerWorkspaceId: workspaceId,
    });
    setToast(true);
    setObj({
      title: 'watcher Successfully',
      description: `${name} can now respond to the messages for this Thread`,
    });
  };

  const assignMemberToChannel = (teamMemberInvite: string, name: string) => {
    updateChannelMemberRole({
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      showToast: true,
      members: [
        {
          id: teamMemberInvite,
          issueRole: IssueRole.ASSIGNED,
        },
      ],
      inviteId,
      sellerWorkspaceId: workspaceId,
    });
    setToast(true);
    setObj({
      title: 'Assigned Successfully',
      description: `${name} can now respond to the messages for this issue`,
    });
  };

  useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  const AntSwitch = styled(Switch)(({ theme }) => ({
    width: 28,
    height: 16,
    padding: 0,
    display: 'flex',
    '&:active': {
      '& .MuiSwitch-thumb': {
        width: 15,
      },
      '& .MuiSwitch-switchBase.Mui-checked': {
        transform: 'translateX(9px)',
      },
    },
    '& .MuiSwitch-switchBase': {
      padding: 2,
      '&.Mui-checked': {
        transform: 'translateX(12px)',
        color: '#fff',
        '& + .MuiSwitch-track': {
          opacity: 1,
          backgroundColor: '#1890ff',
          ...theme.applyStyles('dark', {
            backgroundColor: '#177ddc',
          }),
        },
      },
    },
    '& .MuiSwitch-thumb': {
      boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
      width: 12,
      height: 12,
      borderRadius: 6,
      // Rework - Requires a permanent fix
      // transition: theme.transitions.create(['width'], {
      //   duration: 200,
      // }),
    },
    '& .MuiSwitch-track': {
      borderRadius: 16 / 2,
      opacity: 1,
      backgroundColor: 'rgba(0,0,0,.25)',
      boxSizing: 'border-box',
      ...theme.applyStyles('dark', {
        backgroundColor: 'rgba(255,255,255,.35)',
      }),
    },
  }));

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
              <AssignTeamMember
                updateChannelMemberRoleRes={updateChannelMemberRoleResponse}
                eachItemRes={item}
                unassignMemberToChannel={unassignMemberToChannel}
                assignMemberToChannel={assignMemberToChannel}
              />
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
      <Toast
        open={toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={toastObj?.title}
        description={toastObj?.description}
      />
    </>
  );
};

export default ChannelDetailsMembersTable;
