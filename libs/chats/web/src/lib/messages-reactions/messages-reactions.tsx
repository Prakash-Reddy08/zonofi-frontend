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
}

export const MessagesReactions: React.FC<MessageReactionProps> = ({
  envelope,
  reactionList,
  setReactionList,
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

  return reactionList?.map((reaction) => {
    return (
      <div key={reaction?.emoji} className="message-reactions-container">
        <Emoji unified={reaction?.emoji} size={12} />
        {reaction?.count > 1 && (
          <span className="font-primary-regular">{reaction.count}</span>
        )}
      </div>
    );
  });
};
