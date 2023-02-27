import React, { useState } from 'react';
import {
  AddMember,
  ChannelDetails,
  EditChannel,
} from '@zonofi/seller-channels-stack';
import { useNavigate } from 'react-router-dom';
import { View } from 'react-native';
import {
  ChannelType,
  getChannelById,
  getSelectedChannel,
  getThreadById,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface ChannelDetailsScreenProps {
  setOpenDetails: (state: boolean) => void;
}

export const ChannelDetailsScreen: React.FC<ChannelDetailsScreenProps> = ({
  setOpenDetails,
}) => {
  const channelInfo = useAppSelector(getSelectedChannel);
  const channelId = channelInfo.id;

  const navigate = useNavigate();
  const [showMembers, setShowMembers] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const channelDetails =
    channelInfo.type === ChannelType.Thread
      ? getThreadById(channelId)
      : getChannelById(channelId);

  const onCloseChannelDetails = () => {
    channelInfo.type === ChannelType.Thread
      ? navigate(`/admin/communication/threads?threadChannelID=${channelId}`)
      : navigate(`/admin/communication/channels?channelId=${channelId}`);
    setOpenDetails(false);
  };
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'rgb(27, 28, 35)',
      }}
    >
      {showMembers && (
        <AddMember
          route={channelId}
          onClose={() => setShowMembers(false)}
          channelDetails={channelDetails}
          navigation={navigate}
          setOpenDetails={setOpenDetails}
          navigateToChannelDetailsScreen={() => {}}
        />
      )}

      {showEdit && (
        <EditChannel route={channelId} onClose={() => setShowEdit(false)} />
      )}
      {!showMembers && !showEdit && (
        <ChannelDetails
          channelDetails={channelDetails}
          channelId={channelId}
          onCloseChannelDetails={onCloseChannelDetails}
          onEdit={() => setShowEdit(true)}
          onNext={() => setShowMembers(true)}
          channelType={channelInfo.type}
          navigateToEditChannelScreen={() => {}}
          navigateToAddMemberScreen={() => {}}
          navigateToMyChannelScreen={() => {}}
        />
      )}
    </View>
  );
};
