import React, { useState } from 'react';
import {
  AddMember,
  ChannelDetails,
  EditChannel,
} from '@zonofi/seller-channels-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { View } from 'react-native';

interface ChannelDetailsScreenProps {
  setOpenDetails: (state: boolean) => void;
}

export const ChannelDetailsScreen: React.FC<ChannelDetailsScreenProps> = ({
  setOpenDetails,
}) => {
  const [queryParameters] = useSearchParams();
  const channelId = queryParameters.get('channelId');
  const navigate = useNavigate();
  const [showMembers, setShowMembers] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const onCloseChannelDetails = () => {
    navigate(`/admin/communication/channels?channelId=${channelId}`);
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
        <AddMember route={channelId} onClose={() => setShowMembers(false)} />
      )}

      {showEdit && (
        <EditChannel route={channelId} onClose={() => setShowEdit(false)} />
      )}
      {!showMembers && !showEdit && (
        <ChannelDetails
          channelId={channelId}
          onCloseChannelDetails={onCloseChannelDetails}
          onEdit={() => setShowEdit(true)}
          onNext={() => setShowMembers(true)}
        />
      )}
    </View>
  );
};
