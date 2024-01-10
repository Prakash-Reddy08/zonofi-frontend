import {
  AddChannelMemberRequest,
  dispatch,
  getChannelDetailsMapData,
  getCurrentChannelId,
  getUser,
  getUserData,
  getWorkspaceId,
  updateChanelDetailsMapData,
  useAddChannelMemberMutation,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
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
  const [getChannelDetails, getChannelDetailsResponse] =
    useLazyGetChannelDetailsQuery();
  const userId = useAppSelector(getUser).id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const channelId = useAppSelector(getCurrentChannelId);
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const channelDetailsMapData = useAppSelector(getChannelDetailsMapData);

  const onAddMember = () => {
    const payload: AddChannelMemberRequest = {
      channelId: channelId,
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
      getChannelDetails({
        workspaceId: workspaceId,
        channelId: channelId,
      });
      addMember(memberId);
    }
  }, [addResponse]);

  React.useEffect(() => {
    if (getChannelDetailsResponse.isSuccess) {
      const currentMap = channelDetailsMapData;
      dispatch(
        updateChanelDetailsMapData({
          ...currentMap,
          [channelId]: getChannelDetailsResponse.data,
        })
      );
    }
  }, [getChannelDetailsResponse]);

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
