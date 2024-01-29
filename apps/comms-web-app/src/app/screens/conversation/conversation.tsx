import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
} from '@zonofi/communication-chats-stack';
import {
  getCurrentChannel,
  getCurrentThreadId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChannelDetailsTabs } from '@zonofi/shared';
import _ from 'lodash';

interface ConversationProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
  addCustomerModal?: () => void;
  isThread?: boolean;
}

export const Conversation: React.FC<ConversationProps> = (props) => {
  const { isThread = false } = props;

  const currentChannel = useAppSelector(getCurrentChannel);
  const currentThreadId = useAppSelector(getCurrentThreadId);

  return isThread ? (
    <ConversationComponent {...props} id={currentThreadId} canType={true} />
  ) : (
    <ConversationComponent
      {...props}
      id={currentChannel?.id}
      canType={!['principal', 'app']?.includes(currentChannel?.type)}
    />
  );
};

interface ConversationComponentProps extends ConversationProps {
  id: string;
  canType: boolean;
}

const ConversationComponent: React.FC<ConversationComponentProps> = ({
  id,
  isThread,
  openDetailsDrawer,
  addCustomerModal,
  canType,
}) => {
  return (
    <Chat theme="light" isThread={isThread}>
      {!_.isEmpty(id) && (
        <ChatHeader openDetailsDrawer={openDetailsDrawer} isThread={isThread} />
      )}
      <MessageList
        fetchMessages={25}
        addCustomerModal={addCustomerModal}
        isThread={isThread}
      />
      {!_.isEmpty(id) && canType && <MessageInput isThread={isThread} />}
    </Chat>
  );
};
