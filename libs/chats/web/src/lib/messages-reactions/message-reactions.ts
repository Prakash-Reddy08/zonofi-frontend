import { useCallback } from 'react';
import { MessageEnvelope } from '@zonofi/common';
import { ReactionList } from '@zonofi/chats-common';
import emojiRegex from "emoji-regex";

export const useMessageReactions = () => {
  const isEmoji = (input: string) => {
    const regex = emojiRegex();
    return regex.test(input);
  };

  // Check if the ID is already in the unified format
  const isUnifiedId = useCallback((id: string) => {
    return /^[a-f0-9-]+$/i.test(id); // Case-insensitive match for hex characters and hyphens
  }, []);

  // Convert an emoji to its unified ID
  const emojiToUnified = useCallback((emoji: string) => {
    return [...emoji]
      .map((char) => char.codePointAt(0)?.toString(16)) // Convert each character to its hex code point
      .filter(Boolean) // Remove any undefined values
      .join('-'); // Join with hyphens
  }, []);

  // Ensure the emoji ID is in a valid unified format
  const getValidUnifiedId = useCallback(
    (emojiId: string) => {
      if (isUnifiedId(emojiId)) {
        return emojiId;
      } else if (isEmoji(emojiId)) {
        return emojiToUnified(emojiId);
      } else {
        console.warn(`Invalid emoji: ${emojiId}`);
        return '2753'; // Return a fallback or handle the error
      }
    },
    [isUnifiedId, emojiToUnified]
  );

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
        envelope.actions.reaction
      )) {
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
            !existingReaction ||
            Number(actionTimetoken) > Number(existingReaction.split('|')[1])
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
    [getValidUnifiedId]
  );

  return {
    getValidUnifiedId,
    processReactions,
  };
};
