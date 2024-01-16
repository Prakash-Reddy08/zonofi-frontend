import {
  AddChannelMemberRequest,
  ChannelMembers,
  dispatch,
  getCurrentChannel,
  getUser,
  getUserData,
  getWorkspaceId,
  useAddChannelMemberMutation,
  useAppSelector,
  addChannelMembers,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useContext, useEffect } from 'react';
import Icon from 'react-native-easy-icon';
import React from 'react';
import { ActivityIndicator } from 'react-native';

interface AddMemberButtonProps {
  memberId: string;
  type: string;
  memberList: string[];
  addMember: (val: string) => void;
  deleteMember: (val: string) => void;
  alreadyAdded: boolean;
}

export const AddMemberButton: React.FC<AddMemberButtonProps> = ({
  memberId,
  type,
  memberList,
  addMember,
  deleteMember,
  alreadyAdded,
}) => {
  const { theme } = useContext(ThemeContext);

  const [addChannelMember, addResponse] = useAddChannelMemberMutation();
  const userId = useAppSelector(getUser).id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const channel = useAppSelector(getCurrentChannel);

  const onAddMember = () => {
    const payload: AddChannelMemberRequest = {
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      memberIds: [],
      inviteId,
    };
    if (type === 'customers') {
      addChannelMember({ ...payload, customerIds: [memberId] });
    } else if (type === 'teamMembers') {
      addChannelMember({ ...payload, memberIds: [memberId] });
    }
  };

  useEffect(() => {
    if (addResponse?.isSuccess) {
      const member = { inviteId: memberId };
      let updateMembers: ChannelMembers = {
        customers: type === 'customers' ? [member] : [],
        teamMembers: type === 'teamMembers' ? [member] : [],
      };
      if (channel.channelMembers) {
        const existingMembers = channel.channelMembers;
        const { customers, teamMembers } = existingMembers;
        updateMembers = {
          customers: [...updateMembers.customers, ...customers],
          teamMembers: [...updateMembers.teamMembers, ...teamMembers],
        };
      }
      addMember(memberId);
      dispatch(
        addChannelMembers({
          channelId: channel.id,
          members: updateMembers,
        })
      );
    }
  }, [addResponse]);

  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      {addResponse?.isLoading ? (
        <ActivityIndicator color={'#4481B4'} />
      ) : memberList?.includes(memberId) || alreadyAdded ? (
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: '#6BBE4D',
          }}
        >
          <img alt="" src={SHARED_SVGS.Verified} />
          Added
          {/* <Icon
            type="evilicon"
            name="trash"
            size={14}
            color="#808285"
            style={{ marginLeft: 12 }}
          /> */}
        </span>
      ) : (
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: '#4481B4',
            cursor: 'pointer',
          }}
          onClick={onAddMember}
        >
          <Icon
            type="antdesign"
            name="plus"
            size={14}
            color="#4481B4"
            style={{ marginRight: 4 }}
          />
          Add
        </span>
      )}
    </div>
  );
};
