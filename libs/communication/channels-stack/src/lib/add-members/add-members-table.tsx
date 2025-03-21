import {
  AllInclusiveTable,
  CheckboxNavigate,
  SHARED_SVGS,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect, useState } from 'react';
import {
  ColumnConfig,
  ColumnKey,
  AddChannelMemberRequest,
  CustomerData,
  TeamMember,
  getChannelMemberRoleLoader,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUser,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useChangeChannelMemberRoleMutation,
} from '@zonofi/seller-rtk-store';
import { TouchableOpacity, Image } from 'react-native';
import { MenuItem, Select } from '@mui/material';
import { Spinner } from 'react-bootstrap';
import { AddMemberButton } from './add-member-button';

interface AddMembersTableProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  type: string;
  customersList: CustomerData[];
  teamMemberList: TeamMember[];
  memberList: string[];
  setMemberList: (val: string[]) => void;
  setSelectedIds: (val: string[]) => void;
  selectedIds: string[];
  variant: 'channel' | 'thread' | 'create-thread';
  onAddMember: (id: string) => void;
  onRemoveMember: (id: string) => void;
}

export const AddMembersTable: React.FC<AddMembersTableProps> = ({
  columnConfig,
  type,
  customersList,
  teamMemberList,
  memberList,
  setMemberList,
  setSelectedIds,
  selectedIds,
  variant,
  onAddMember,
  onRemoveMember,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const [idOfMemberToBeUpdated, setIdOfMemberToBeUpdated] = useState('');
  const [changeChannelMemberRole] = useChangeChannelMemberRoleMutation();
  const channelMemberRoleLoader = useAppSelector(getChannelMemberRoleLoader);

  useEffect(() => {
    if (variant !== 'create-thread') {
      const customerIds = channel?.customers?.map((x) => x.inviteId) || [];
      const teamMemberIds = channel?.teamMembers?.map((x) => x.inviteId) || [];
      setMemberList([...customerIds, ...teamMemberIds]);
    } else {
      setMemberList([]);
    }
  }, []);

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === customersList?.length
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      const customerFilterIds = customersList
        ?.filter((item) => !memberList?.includes(item?.id))
        ?.map((y) => y.id);
      const teamMemberFilterIds = teamMemberList
        ?.filter((item) => !memberList?.includes(item?.id))
        ?.map((y) => y.id);

      if (type === 'customers') {
        if (selectedIds?.length === customerFilterIds?.length) {
          setSelectedIds([]);
        } else {
          setSelectedIds(customerFilterIds);
        }
      } else {
        if (selectedIds?.length === teamMemberFilterIds?.length) {
          setSelectedIds([]);
        } else {
          setSelectedIds(teamMemberFilterIds);
        }
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const renderCheckBoxNavigate = (item: CustomerData | TeamMember) => {
    return (
      <CheckboxNavigate
        title={item?.name ?? '-'}
        icon={true}
        profilePic={item?.profilePic}
        image={
          <TouchableOpacity
            onPress={() => {
              selectedIds?.some((id) => id === item?.id)
                ? setSelectedIds(selectedIds.filter((id) => id !== item?.id))
                : setSelectedIds([...selectedIds, item.id]);
            }}
            style={{
              paddingRight: 10,
              paddingLeft: 5,
            }}
            disabled={memberList?.includes(item?.id)}
          >
            <Image
              source={{
                uri: memberList?.includes(item?.id)
                  ? SHARED_SVGS.ChechBoxGreySVG
                  : selectedIds.some((id) => id === item.id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.CheckBoxDefault,
              }}
              style={{
                height: 15,
                width: 15,
              }}
            />
          </TouchableOpacity>
        }
        textOverflowLimit={16}
        isHyperLink={true}
        navigate={() => {}}
      />
    );
  };
  const names = [
    { name: 'Admin', value: 'admin' },
    { name: 'Member', value: 'member' },
  ];

  const workspaceId = useAppSelector(getWorkspaceId);
  const user = useAppSelector(getUserData);
  const userId = user?.id;
  const inviteId = user?.inviteId;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const handleChangeMemberRole = (roleSlug: string, memberId: string) => {
    const addPayload: AddChannelMemberRequest = {
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      members: [],
      showToast: false,
      inviteId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    };

    setIdOfMemberToBeUpdated(memberId);

    changeChannelMemberRole({
      ...addPayload,
      members: [{ id: memberId, role: roleSlug }],
    });
  };

  const getRowCellDataMap = () => {
    if (type === 'customers') {
      return customersList?.map((item: CustomerData) => {
        return {
          customerName: renderCheckBoxNavigate(item),
          customerCode: item.distributorCode,
          city: item.cityName,
          state: item.stateName,
          added: (
            <AddMemberButton
              memberId={item?.id}
              isDisabled={selectedIds?.includes(item?.id)}
              memberList={memberList}
              onAddMember={onAddMember}
              onRemoveMember={onRemoveMember}
            />
          ),
        };
      });
    } else if (type === 'teamMembers') {
      return teamMemberList.map((item: TeamMember) => {
        return {
          teamMemberName: renderCheckBoxNavigate(item),
          type: item?.teamMemberRole?.map((x) => x?.title).join(', '),
          mobile: item?.mobile ? `+91-${item?.mobile?.slice(3)}` : '',
          status: item?.isActive ? 'Active' : 'Inactive',
          role: (
            <Select
              displayEmpty
              disabled={
                channel?.teamMembers?.find((tm) => tm.inviteId === item.id)
                  ?.role !== null &&
                !channel?.teamMembers?.find((tm) => tm.inviteId === item.id)
                  ?.role
              }
              value={
                channel?.teamMembers?.find((tm) => tm.inviteId === item.id)
                  ?.role === 'ADMIN'
                  ? 'admin'
                  : 'member'
              }
              onChange={(e) => {
                handleChangeMemberRole(e.target.value, item.id);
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
              {names.map((roleOption) => (
                <MenuItem key={roleOption.name} value={roleOption.value}>
                  {
                    // changeChannelMemberRoleResponse.isLoading ||
                    channelMemberRoleLoader &&
                    item.id === idOfMemberToBeUpdated ? (
                      <>
                        {' '}
                        Updating <Spinner style={{ marginLeft: 4 }} />
                      </>
                    ) : (
                      <>{roleOption.name}</>
                    )
                  }
                </MenuItem>
              ))}
            </Select>
          ),
          added: (
            <AddMemberButton
              memberId={item?.id}
              isDisabled={selectedIds?.includes(item?.id)}
              memberList={memberList}
              onAddMember={onAddMember}
              onRemoveMember={onRemoveMember}
            />
          ),
        };
      });
    }
    return [];
  };

  return <AllInclusiveTable columns={columns} data={getRowCellDataMap()} />;
};
