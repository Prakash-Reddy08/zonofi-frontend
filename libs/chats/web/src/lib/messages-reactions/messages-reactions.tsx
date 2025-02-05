import { Emoji } from 'emoji-picker-react';
import React, { useEffect } from 'react';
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
  console.log(envelope);

  const { getValidUnifiedId } = useMessageReactions();

  // useEffect(() => {
  //   if (envelope?.actions?.reaction) {
  //     console.log("envelope updated")
  //     setReactionList(() => {
  //       const reactionMap = new Map<string, number>();
  //       const userReactionMap = new Map<string, string>(); // Maps uuid -> latest emoji

  //       Object.entries(envelope?.actions?.reaction).forEach(
  //         ([emoji, reactions]) => {
  //           const unifiedEmoji = getValidUnifiedId(emoji);

  //           const sortedReactions = structuredClone(reactions).sort(
  //             (a: any, b: any) =>
  //               Number(b.actionTimetoken) - Number(a.actionTimetoken)
  //           );

  //           sortedReactions.forEach(({ uuid }) => {
  //             // Remove old reaction if exists
  //             if (userReactionMap.has(uuid)) {
  //               const oldEmoji = userReactionMap.get(uuid)!;
  //               reactionMap.set(oldEmoji, reactionMap.get(oldEmoji)! - 1);

  //               // Remove old reaction if count becomes 0
  //               if (reactionMap.get(oldEmoji) === 0) {
  //                 reactionMap.delete(oldEmoji);
  //               }
  //             }

  //             // Store the latest reaction per user
  //             userReactionMap.set(uuid, unifiedEmoji);
  //             reactionMap.set(
  //               unifiedEmoji,
  //               (reactionMap.get(unifiedEmoji) || 0) + 1
  //             );
  //           });
  //         }
  //       );

  //       // ✅ Force array reference update
  //       return [
  //         ...Array.from(reactionMap, ([emoji, count]) => ({ emoji, count })),
  //       ];
  //     });
  //   }
  // }, [envelope]);

  useEffect(() => {
    if (envelope?.actions?.reaction) {
      console.log('envelope updated');

      setReactionList(() => {
        const reactionMap = new Map<string, number>();
        const userReactionMap = new Map<string, string>(); // Maps uuid -> latest emoji

        // Collect latest reaction per user **first** ✅
        Object.entries(envelope?.actions?.reaction).forEach(
          ([emoji, reactions]) => {
            const unifiedEmoji = getValidUnifiedId(emoji);

            // Sort reactions by actionTimetoken (newest first)
            const sortedReactions = structuredClone(reactions).sort(
              (a: any, b: any) =>
                Number(b.actionTimetoken) - Number(a.actionTimetoken)
            );

            sortedReactions.forEach(({ uuid }) => {
              userReactionMap.set(uuid, unifiedEmoji); // Always store latest emoji per user
            });
          }
        );

        // Build reaction count **after processing all users** ✅
        userReactionMap.forEach((emoji) => {
          reactionMap.set(emoji, (reactionMap.get(emoji) || 0) + 1);
        });

        // ✅ Force array reference update
        return Array.from(reactionMap, ([emoji, count]) => ({ emoji, count }));
      });
    }
  }, [envelope]);

  console.log(reactionList);

  return reactionList.map((reaction) => {
    return (
      <div key={reaction?.emoji} className="message-reactions-container">
        <Emoji unified={reaction?.emoji} size={12} />
        {reaction?.count > 1 && (
          <span className="font-primary">{reaction.count}</span>
        )}
      </div>
    );
  });
};

// {reactionsList.map(({reactionId})=> <div className="message-reactions-container">
//       <Emoji unified={reactionId} size={12} />
//     </div>)}
