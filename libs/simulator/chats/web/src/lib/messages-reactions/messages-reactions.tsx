import { Emoji } from 'emoji-picker-react';
import React from 'react';
import './message-reactions.scss';
import { MessageReactionProps } from '@zonofi/simulator-chats-common';

interface MessagesReactionsWebProps extends MessageReactionProps {
  onReactionSelectCallback: (e: any, i: number) => void;
  reactionSelected: number | undefined;
}

export const MessagesReactions: React.FC<MessagesReactionsWebProps> = ({
  onReactionSelectCallback,
  reactionSelected,
  reactions,
}) => {
  return reactions?.map((reaction, index) => {
    return (
      <div
        key={reaction?.emoji}
        className="message-reactions-container"
        onClick={(e) => {
          e.stopPropagation();
          onReactionSelectCallback(reaction, index);
        }}
        style={
          reactionSelected === index ? { border: '1px solid #32A7E8' } : {}
        }
      >
        <div className="message-reactions-emoji-container">
          <Emoji unified={reaction?.emoji} size={16} />
        </div>
        {reaction?.count > 1 && (
          <span className="tertiary-font-regular reaction-count">
            {reaction.count}
          </span>
        )}
      </div>
    );
  });
};
