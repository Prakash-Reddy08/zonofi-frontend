import {
  getCurrentChannel,
  getUser,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useRemoveChannelMemberMutation,
  getSelectedPrincipalAccount,
  RemoveChannelMemberRequest,
  useCreateIssueThreadMutation,
  CreateIssueThread,
  MessageEnvelope,
  upsertChannel,
  dispatch,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';
import React from 'react';
import { ActivityIndicator } from 'react-native';
import WarningModal from '../warning-modal/warning-modal';

interface AddThreadMemberButtonProps {
  memberId: string;
  type: string;
  memberList: string[];
  addMember: (val: string) => void;
  removeMember: (val: string) => void;
  isDisabled: boolean;
  messageEnvelope: MessageEnvelope;
}

export const AddThreadMemberButton: React.FC<AddThreadMemberButtonProps> = ({
  memberId,
  type,
  memberList,
  addMember,
  removeMember,
  isDisabled,
  messageEnvelope,
}) => {
  const { theme } = useContext(ThemeContext);

  const [createIssue, response] = useCreateIssueThreadMutation();

  const [removeChannelMember, removeResponse] =
    useRemoveChannelMemberMutation();
  const userId = useAppSelector(getUser).id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const channel = useAppSelector(getCurrentChannel);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const addPayload: CreateIssueThread = {
    message: messageEnvelope.message.text || messageEnvelope.message.type,
    messageId: messageEnvelope.message._id,
    channelId: messageEnvelope.channel || '',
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

  const onAddThreadMember = () => {
    if (type === 'customers') {
      addMember(memberId);
      // createIssue({ ...addPayload, customerInviteIds: [memberId] });
    } else if (type === 'teamMembers') {
      createIssue({
        ...addPayload,
      });
    }
  };

  const onRemoveMember = () => {
    if (type === 'customers') {
      removeMember(memberId);

      // removeChannelMember({ ...removePayload, customerIds: [memberId] });
    } else if (type === 'teamMembers') {
      removeChannelMember({ ...removePayload, memberIds: [memberId] });
    }
  };

  useEffect(() => {
    if (response?.isSuccess) {
      addMember(memberId);
    } else {
      setOpenWarningModal(false);
    }
  }, [response]);

  useEffect(() => {
    if (removeResponse?.isSuccess) {
      const { customers, teamMembers } = channel;
      removeMember(memberId);
      dispatch(
        upsertChannel({
          [channel.id]: {
            ...channel,
            customers: customers?.filter((x) => x.inviteId !== memberId),
            teamMembers: teamMembers?.filter((x) => x.inviteId !== memberId),
          },
        })
      );
    }
  }, [removeResponse]);

  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      {response?.isLoading ? (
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
            color: isDisabled ? '#808285' : '#4481B4',
            cursor: !isDisabled ? 'pointer' : undefined,
          }}
          onClick={() => {
            !isDisabled && onAddThreadMember();
          }}
        >
          <Icon
            type="antdesign"
            name="plus"
            size={14}
            color={isDisabled ? '#808285' : '#4481B4'}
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
