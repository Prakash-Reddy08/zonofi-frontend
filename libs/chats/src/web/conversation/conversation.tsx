import React from 'react';
import './conversation.scss';
import { useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { theme } from '@zonofi/common';
import { ConversationProps, useGetCurrentChannelData } from '../../common';
import { ChatHeader } from '../chat-header';
import { MessageList } from '../message-list';

export const Conversation: React.FC<ConversationProps> = ({
  onOpenDetails,
}) => {
  const location = useLocation();
  const entityIsChannels = location.pathname.split('/')[2] === 'communication';
  const entityName = entityIsChannels ? 'Channel' : 'Thread';

  const { channelId } = useGetCurrentChannelData();

  return isEmpty(channelId) ? (
    <div
      className="pn-msg__empty comms-font-size-medium"
      style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
    >
      Please select a {entityName}
    </div>
  ) : (
    <div className="conversation">
      <ChatHeader onOpenDetails={onOpenDetails} />
      <MessageList />
    </div>
  );
};
