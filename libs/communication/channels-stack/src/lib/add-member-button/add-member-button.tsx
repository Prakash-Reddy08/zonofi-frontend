import {
  AddChannelMemberRequest,
  getCurrentChannelId,
  getUser,
  getWorkspaceId,
  useAddChannelMemberMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useContext, useEffect } from 'react';
import Icon from 'react-native-easy-icon';
import React from 'react';

interface AddMemberButtonProps {
  channelId: string;
  memberId: string;
  type: string;
  memberList: string[];
  addMember: (val: string) => void;
  deleteMember: (val: string) => void;
}

export const AddMemberButton: React.FC<AddMemberButtonProps> = ({
  // channelId,
  memberId,
  type,
  memberList,
  addMember,
  deleteMember,
}) => {
  const { theme } = useContext(ThemeContext);

  const [addChannelMember, addResponse] = useAddChannelMemberMutation();
  const userId = useAppSelector(getUser).id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const channelId = useAppSelector(getCurrentChannelId);

  const onAddMember = () => {
    const payload: AddChannelMemberRequest = {
      channelId: channelId,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      memberIds: [],
    };
    if (type === 'customers') {
      addChannelMember({ ...payload, customerIds: [memberId] });
    } else if (type === 'teamMembers') {
      addChannelMember({ ...payload, memberIds: [memberId] });
    }
  };

  useEffect(() => {
    if (addResponse?.isSuccess) {
      addMember(memberId);
    }
  }, [addResponse]);

  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      {memberList?.includes(memberId) ? (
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
