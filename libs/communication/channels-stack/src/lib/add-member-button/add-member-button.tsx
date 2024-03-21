import {
  AddChannelMemberRequest,
  dispatch,
  getCurrentChannel,
  getUser,
  getUserData,
  getWorkspaceId,
  useAddChannelMemberMutation,
  useAppSelector,
  upsertChannel,
  useRemoveChannelMemberMutation,
  getSelectedPrincipalAccount,
  RemoveChannelMemberRequest,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import React from 'react';
import { ActivityIndicator } from 'react-native';
import WarningModal from '../warning-modal/warning-modal';

interface AddMemberButtonProps {
  memberId: string;
  type: string;
  memberList: string[];
  addMember: (val: string) => void;
  removeMember: (val: string) => void;
  isDisabled: boolean;
}

export const AddMemberButton: React.FC<AddMemberButtonProps> = ({
  memberId,
  type,
  memberList,
  addMember,
  removeMember,
  isDisabled,
}) => {
  const { theme } = useContext(ThemeContext);

  const [addChannelMember, addResponse] = useAddChannelMemberMutation();
  const [removeChannelMember, removeResponse] =
    useRemoveChannelMemberMutation();
  const userId = useAppSelector(getUser).id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const channel = useAppSelector(getCurrentChannel);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const addPayload: AddChannelMemberRequest = {
    channelId: channel.id,
    workspaceId: workspaceId,
    userId: userId,
    customerIds: [],
    members: [],
    inviteId,
    sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
  };

  const removePayload: RemoveChannelMemberRequest = {
    channelId: channel.id,
    workspaceId: workspaceId,
    userId: userId,
    customerIds: [],
    memberIds: [],
    inviteId,
    sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
  };

  const onAddMember = () => {
    if (type === 'customers') {
      addChannelMember({ ...addPayload, customerIds: [memberId] });
    } else if (type === 'teamMembers') {
      addChannelMember({
        ...addPayload,
        members: [{ id: memberId, role: 'member' }],
      });
    }
  };

  const onRemoveMember = () => {
    if (type === 'customers') {
      removeChannelMember({ ...removePayload, customerIds: [memberId] });
    } else if (type === 'teamMembers') {
      removeChannelMember({ ...removePayload, memberIds: [memberId] });
    }
  };

  useEffect(() => {
    if (addResponse?.isSuccess) {
      const { customers, teamMembers } = channel;
      const member = { inviteId: memberId };
      addMember(memberId);
      dispatch(
        upsertChannel({
          [channel.id]: {
            customers: [
              ...(type === 'customers' ? [member] : []),
              ...(customers || []),
            ],
            teamMembers: [
              ...(type === 'teamMembers' ? [member] : []),
              ...(teamMembers || []),
            ],
          },
        })
      );
    } else {
      setOpenWarningModal(false);
    }
  }, [addResponse]);

  useEffect(() => {
    if (removeResponse?.isSuccess) {
      const { customers, teamMembers } = channel;
      removeMember(memberId);
      dispatch(
        upsertChannel({
          [channel.id]: {
            customers: customers?.filter((x) => x.inviteId !== memberId),
            teamMembers: teamMembers?.filter((x) => x.inviteId !== memberId),
          },
        })
      );
    }
  }, [removeResponse]);

  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      {addResponse?.isLoading ? (
        <ActivityIndicator color={'#4481B4'} />
      ) : memberList?.includes(memberId) ? (
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: '#6BBE4D',
            alignItems: 'center',
            justifyContent: 'center',
            display: 'flex',
          }}
        >
          <img
            alt=""
            src={SHARED_SVGS.Verified}
            style={{ marginRight: 4, height: 16 }}
          />
          Added
          <img
            src={SHARED_SVGS.DeleteIcon}
            alt=""
            style={{
              marginLeft: 12,
              height: 16,
              cursor: 'pointer',
            }}
            onClick={() => {
              setOpenWarningModal(true);
            }}
          />
        </span>
      ) : (
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: isDisabled ? '#808285' : theme.secondary,
            cursor: !isDisabled ? 'pointer' : undefined,
          }}
          onClick={() => {
            !isDisabled && onAddMember();
          }}
        >
          <Icon
            type="antdesign"
            name="plus"
            size={14}
            color={isDisabled ? '#808285' : theme.secondary}
            style={{ marginRight: 4 }}
          />
          Add
        </span>
      )}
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
          onPress: onRemoveMember,
        }}
      />
    </div>
  );
};
