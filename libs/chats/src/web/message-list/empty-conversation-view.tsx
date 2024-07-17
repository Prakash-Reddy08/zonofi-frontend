import React from 'react';
import { Avatar } from '../avatar';
import {
  EMPTY_CHANNEL_MESSAGE,
  EMPTY_THREAD_MESSAGE,
  chatStyles,
  useGetCurrentChannelData,
} from '../../common';

export const EmptyConversationView: React.FC = () => {
  const { channelId, channelName, isChannel, emojiId } =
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
      <div style={chatStyles.fontRegular16Secondary}>
        {isChannel ? EMPTY_CHANNEL_MESSAGE : EMPTY_THREAD_MESSAGE}
      </div>
    </div>
  );
};
