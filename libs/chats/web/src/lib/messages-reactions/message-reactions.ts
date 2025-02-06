import { useCallback } from 'react';
import { MessageEnvelope } from '@zonofi/common';
import { ReactionList } from '@zonofi/chats-common';
// import emojiRegex from 'emoji-regex';

export const useMessageReactions = () => {
  const isUnifiedId = (id: string) => /^[a-f0-9-]+$/.test(id); // Allow '-' for multi-codepoint emojis

  const emojiToUnified = (emoji: string) =>
    [...emoji]
      .map((char) => char.codePointAt(0)?.toString(16)) // Get hexadecimal representation
      .filter(Boolean) // Remove any undefined values
      .join('-'); // Join for multi-codepoint emojis

  const isValidUnifiedId = (unifiedId: string) => isNaN(Number(unifiedId));

  const getValidUnifiedId = (emojiId: string) => {
    return isUnifiedId(emojiId) && isValidUnifiedId(emojiId)
      ? emojiId
      : isValidUnifiedId(emojiToUnified(emojiId))
      ? emojiToUnified(emojiId)
      : '';
  };

  const processReactions = useCallback(
    (envelope: MessageEnvelope | undefined): ReactionList[] => {
      if (!envelope?.actions?.reaction) {
        return [];
      }

      // Create maps for tracking user reactions and counts
      const reactionMap = new Map<string, number>();
      const userReactionMap = new Map<string, string>();

      // Process all reactions to get latest reaction per user
      for (const [emoji, reactions] of Object.entries(
        envelope?.actions?.reaction
      )) {
        console.log(emoji);
        const unifiedEmoji = getValidUnifiedId(emoji);

        // Get all reactions for this emoji, sorted by timestamp
        const sortedReactions = reactions
          .slice()
          .sort(
            (a: any, b: any) =>
              Number(b.actionTimetoken) - Number(a.actionTimetoken)
          );

        // Store only the latest reaction per user
        for (const { uuid, actionTimetoken } of sortedReactions) {
          const existingReaction = userReactionMap.get(uuid);

          // Only update if this is a new reaction or a more recent one
          if (
            (!existingReaction ||
              Number(actionTimetoken) >
                Number(existingReaction.split('|')[1])) &&
            unifiedEmoji?.length !== 0
          ) {
            userReactionMap.set(uuid, `${unifiedEmoji}|${actionTimetoken}`);
          }
        }
      }

      // Count reactions from the user reaction map
      for (const [_, value] of userReactionMap) {
        const emoji = value.split('|')[0];
        reactionMap.set(emoji, (reactionMap.get(emoji) || 0) + 1);
      }

      // Convert map to array format and return
      return Array.from(reactionMap, ([emoji, count]) => ({ emoji, count }));
    },
    []
  );

  return {
    getValidUnifiedId,
    processReactions,
  };
};
