import React from 'react';
import { MessageInputProps } from './message-input-common';
import { useGetCurrentChannelData, useMessageInputCore } from '../hooks';
import { ReplyTo } from '../reply-to';

export const MessageInput: React.FC<MessageInputProps> = ({ hidden }) => {
  const {} = useMessageInputCore();
  return (
    <div className={`msg-input-root ${hidden ? 'msg-input-root__hidden' : ''}`}>
      <ReplyTo />
    </div>
  );
};
