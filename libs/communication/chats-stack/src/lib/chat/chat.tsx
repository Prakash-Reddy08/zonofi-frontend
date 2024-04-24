import {
  Chat as ChatComponent,
  ChatProps,
} from '@zonofi/communication-components';
import './chat.scss';
import React from 'react';

export const Chat: React.FC<ChatProps> = (props) => {
  return (
    <div
      style={{
        flex: 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <ChatComponent {...props} />
    </div>
  );
};
