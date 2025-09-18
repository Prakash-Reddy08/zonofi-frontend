import React from 'react';
import { Avatar } from '../avatar';
import {
  chatStyles,
  useGetCurrentChannelData,
} from '@zonofi/simulator-chats-common';

export const EmptyConversationView: React.FC = () => {
  const { channelId, channelName, emojiId, emptyChannelMessage } =
    useGetCurrentChannelData();

  return (
    <div className="chat-flexColumnAlStart empty-conversation_container">
      <Avatar
        id={channelId}
        size={'large'}
        title={channelName}
        variant={'user'}
        emojiId={emojiId}
      />
      <div style={chatStyles.fontSemiBold20Primary}>{channelName}</div>
      <div style={chatStyles.fontRegular16Secondary}>{emptyChannelMessage}</div>
    </div>
  );
};
