import React from 'react';
import './conversation.scss';
import { ChatHeader } from '../chat-header';
import { ConversationProps, useGetCurrentChannelData } from '../../common';
import { MessageInput } from '../message-input';
import { useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { theme } from '@zonofi/common';
import { MessageList } from '../message-list';

export const Conversation: React.FC<ConversationProps> = ({
  onOpenDetails,
}) => {
  const location = useLocation();
  const entityIsChannels = location.pathname.split('/')[2] === 'communication';
  const entityName = entityIsChannels ? 'Channel' : 'Thread';

  const { channelId, hideInput } = useGetCurrentChannelData();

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
      <MessageInput hidden={hideInput} />
    </div>
  );
};
