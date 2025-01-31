import { Emoji } from 'emoji-picker-react';
import React from 'react';
import './message-reactions.scss';

interface MessageReactionProps {
  reactionId: string;
}

export const MessagesReactions: React.FC<MessageReactionProps> = ({
  reactionId,
}) => {
  return (
    <div className="message-reactions-container">
      <Emoji unified={reactionId} size={12} />
    </div>
  );
};
