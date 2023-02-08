import React, { } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  getChannelById,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { Conversation } from '../chat-conversation/ChatConversation';
import { ChatHeader } from '../chat-header/ChatHeader';
import { colors } from '@zonofi/shared';

interface ChatContainerProps {
  setForwardModal: any;
  setOpenDetails: (state: boolean) => void;
  navigate?: () => void;
  channelID: string;
  navigateToChannelDetailsScreen: () => void;
}
export const ChatContainer: React.FC<ChatContainerProps> = ({
  setForwardModal,
  setOpenDetails,
  navigateToChannelDetailsScreen,
  channelID,
  navigate,
}) => {
  const channel = getChannelById(channelID);
  const user = useAppSelector(getUserData);

  return (
    <LinearGradient
      colors={[
        colors.darkGunmetal.color,
        colors.backgroundLinearGradient.secondColor,
      ]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <ChatHeader
        channel={channel}
        navigateToChannelDetailsScreen={() => {
          navigateToChannelDetailsScreen();
          setOpenDetails(true);
        }}
      />

      {channel && (
        <Conversation
          user={user}
          channelItem={channel}
          setForwardModal={setForwardModal}
        />
      )}
    </LinearGradient>
  );
};
