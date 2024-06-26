import React from 'react';
import { useGetCurrentChannelData } from '../hooks';
import { Avatar } from '../avatar';
import './empty-conversation.scss';
import '../styles/chat-styles.scss';
import { chatStyles } from '../styles';
import { theme } from '@zonofi/common';
import { EMPTY_CHANNEL_MESSAGE } from './empty-conversation-common';

export const EmptyConversation: React.FC = () => {
  const { channelId, channelName } = useGetCurrentChannelData();

  return (
    <div className="chat-flexColumnAlStart empty-conversation_container">
      <Avatar
        id={channelId}
        size={'large'}
        title={channelName}
        variant={'user'}
      />
      <div style={{ ...chatStyles.fontSemiBold20, color: theme.text.primary }}>
        {channelName}
      </div>
      <div style={{ ...chatStyles.fontRegular16, color: theme.text.secondary }}>
        {EMPTY_CHANNEL_MESSAGE}
      </div>
    </div>
  );
};
