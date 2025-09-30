import { chatStyles } from '@zonofi/chats-common/styles';
import React from 'react';

export const InternalNoteLabel: React.FC = () => {
  return (
    <div
      className="internal-note-label comms-font-size-regular"
      style={chatStyles.fontSemiBold14Primary}
    >
      <span>Internal Note</span>
      <hr />
    </div>
  );
};
