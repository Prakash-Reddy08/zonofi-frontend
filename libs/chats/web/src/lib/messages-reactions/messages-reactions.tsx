import { Emoji } from 'emoji-picker-react';
import React, { useEffect, useMemo } from 'react';
import './message-reactions.scss';
import { MessageEnvelope } from '@zonofi/common';
import { ReactionList } from '@zonofi/chats-common';
import { useMessageReactions } from './message-reactions';

interface MessageReactionProps {
  envelope: MessageEnvelope;
  reactionList: ReactionList[];
  setReactionList: React.Dispatch<React.SetStateAction<ReactionList[]>>;
  onReactionSelectCallback: (e: any, i: number) => void;
  reactionSelected: number | undefined;
}

export const MessagesReactions: React.FC<MessageReactionProps> = ({
  envelope,
  reactionList,
  setReactionList,
  onReactionSelectCallback,
  reactionSelected
}) => {
  // console.log(envelope);

  const { processReactions } = useMessageReactions();

  // optimizing previous approach
  const newReactions = useMemo(() => {
    if (!envelope?.actions?.reaction) return [];
    console.log('Processing new reactions');
    return processReactions(envelope);
  }, [envelope, processReactions]);

  // Only update state if reactions have changed
  useEffect(() => {
    if (newReactions.length > 0) {
      console.log('Updating reaction list');
      setReactionList(newReactions);
    }
  }, [newReactions, setReactionList]);

  // console.log(reactionList);

  return reactionList?.map((reaction,index) => {
    return (
      <div
        key={reaction?.emoji}
        className="message-reactions-container"
        onClick={(e) => {
          e.stopPropagation();
          onReactionSelectCallback(reaction, index);
        }}
        style={reactionSelected === index ? {border: "1px solid #32A7E8"} : {}}
      >
        <div className="message-reactions-emoji-container">
          <Emoji unified={reaction?.emoji} size={16}/>
        </div>
        {reaction?.count > 1 && (
          <span className="primary-font-regular reaction-count">{reaction.count}</span>
        )}
      </div>
    );
  });
};
