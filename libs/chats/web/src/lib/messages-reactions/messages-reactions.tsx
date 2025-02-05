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
  console.log(envelope);

  const { processReactions } = useMessageReactions();

  // Previous implementation with direct emoji updates and removals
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

  // Current implementation before optimization
  // useEffect(() => {
  //   if (envelope?.actions?.reaction) {
  //     console.log('envelope updated');

  //     setReactionList(() => {
  //       const reactionMap = new Map<string, number>();
  //       const userReactionMap = new Map<string, string>(); // Maps uuid -> latest emoji

  //       // Collect latest reaction per user **first**
  //       Object.entries(envelope?.actions?.reaction).forEach(
  //         ([emoji, reactions]) => {
  //           const unifiedEmoji = getValidUnifiedId(emoji);

  //           // Sort reactions by actionTimetoken (newest first)
  //           const sortedReactions = structuredClone(reactions).sort(
  //             (a: any, b: any) =>
  //               Number(b.actionTimetoken) - Number(a.actionTimetoken)
  //           );

  //           sortedReactions.forEach(({ uuid }) => {
  //             userReactionMap.set(uuid, unifiedEmoji); // Always store latest emoji per user
  //           });
  //         }
  //       );

  //       // Build reaction count **after processing all users** ✅
  //       userReactionMap.forEach((emoji) => {
  //         reactionMap.set(emoji, (reactionMap.get(emoji) || 0) + 1);
  //       });

  //       console.log(userReactionMap, reactionMap);

  //       // ✅ Force array reference update
  //       return Array.from(reactionMap, ([emoji, count]) => ({ emoji, count }));
  //     });

  //     console.log(reactionList);
  //   }
  // }, [envelope]);

  // Alternative implementation with temporary maps
  // useEffect(() => {
  //   if (envelope?.actions?.reaction) {
  //     console.log('envelope updated');

  //     // ✅ Temporary maps for tracking reactions
  //     const tempUserReactionMap = new Map<string, string>(); // uuid -> latest emoji
  //     const tempReactionMap = new Map<string, number>(); // emoji -> count

  //     Object.entries(envelope.actions.reaction).forEach(
  //       ([emoji, reactions]) => {
  //         const unifiedEmoji = getValidUnifiedId(emoji);

  //         // ✅ Use structuredClone to deep copy reactions safely
  //         const sortedReactions = structuredClone(reactions).sort(
  //           (a: any, b: any) =>
  //             Number(b.actionTimetoken) - Number(a.actionTimetoken)
  //         );

  //         sortedReactions.forEach(({ uuid }) => {
  //           // ✅ Remove previous reaction if the user has reacted before
  //           if (tempUserReactionMap.has(uuid)) {
  //             const oldEmoji = tempUserReactionMap.get(uuid)!;
  //             tempReactionMap.set(
  //               oldEmoji,
  //               (tempReactionMap.get(oldEmoji) || 0) - 1
  //             );

  //             // ✅ Remove old reaction if count reaches 0
  //             if (tempReactionMap.get(oldEmoji) === 0) {
  //               tempReactionMap.delete(oldEmoji);
  //             }
  //           }

  //           // ✅ Assign the latest reaction to the user
  //           tempUserReactionMap.set(uuid, unifiedEmoji);
  //         });
  //       }
  //     );

  //     // ✅ Count only the latest reactions
  //     tempUserReactionMap.forEach((emoji) => {
  //       tempReactionMap.set(emoji, (tempReactionMap.get(emoji) || 0) + 1);
  //     });

  //     console.log('Final userReactionMap:', tempUserReactionMap);
  //     console.log('Final reactionMap:', tempReactionMap);

  //     // ✅ Set state with only valid reactions
  //     setReactionList(
  //       Array.from(tempReactionMap, ([emoji, count]) => ({ emoji, count }))
  //     );
  //   }
  // }, [envelope]);

  // Memoize the reactions calculation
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

// Previous rendering approach
// {reactionsList.map(({reactionId})=> <div className="message-reactions-container">
//       <Emoji unified={reactionId} size={12} />
//     </div>)}
