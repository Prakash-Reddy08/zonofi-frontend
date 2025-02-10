import { useState, useCallback, useRef, useEffect } from 'react';
import { MessageEnvelope } from '@zonofi/common';

interface ReactionAction {
  uuid: string;
  actionTimetoken: string;
}

interface UseReactionManagementReturn {
  getLastReactionToken: (emojiId: string) => string | undefined;
  updateReactionToken: (emojiId: string, token: string) => void;
  getLatestTokenFromReactions: (
    reactions: Record<string, ReactionAction[]>,
    emojiId: string
  ) => string | undefined;
  processReactionUpdate: (emojiId: string) => string | undefined;
}

export const useReactionManagement = (
  envelope: MessageEnvelope
): UseReactionManagementReturn => {
  const reactionTokenHistory = useRef<Map<string, string>>(new Map());
  const lastProcessedReactions = useRef<string>('');

  const getLatestTokenFromReactions = useCallback(
    (reactions: any, emojiId: string): string | undefined => {
      const actions = structuredClone(reactions)[emojiId];
      if (!actions?.length) return undefined;

      // Sort by timetoken in descending order and get the latest
      return actions.sort(
        (a, b) => Number(b.actionTimetoken) - Number(a.actionTimetoken)
      )[0]?.actionTimetoken;
    },
    []
  );

  // Update token history when envelope reactions change
  useEffect(() => {
    if (!envelope?.actions?.reaction) return;

    // Create a unique identifier for current reaction state
    const reactionSignature = JSON.stringify(envelope?.actions?.reaction);

    // Skip if we've already processed this exact reaction state
    if (reactionSignature === lastProcessedReactions.current) return;

    lastProcessedReactions.current = reactionSignature;

    // Update tokens for all emojis in the reactions
    Object.keys(envelope?.actions?.reaction).forEach((emojiId) => {
      const latestToken = getLatestTokenFromReactions(
        envelope.actions.reaction,
        emojiId
      );
      if (latestToken) {
        reactionTokenHistory.current.set(emojiId, latestToken);
      }
    });
  }, [envelope?.actions?.reaction, getLatestTokenFromReactions]);

  const getLastReactionToken = useCallback(
    (emojiId: string): string | undefined => {
      // First check our tracked history
      const historicalToken = reactionTokenHistory.current.get(emojiId);
      if (historicalToken) return historicalToken;

      // If no historical token, check the envelope reactions
      if (envelope?.actions?.reaction) {
        return getLatestTokenFromReactions(envelope.actions.reaction, emojiId);
      }

      return undefined;
    },
    [envelope?.actions?.reaction, getLatestTokenFromReactions]
  );

  const updateReactionToken = useCallback((emojiId: string, token: string) => {
    reactionTokenHistory.current.set(emojiId, token);
  }, []);

  const processReactionUpdate = useCallback(
    (emojiId: string): string | undefined => {
      const lastToken = getLastReactionToken(emojiId);
      console.debug(
        `Processing reaction update for emoji ${emojiId} with last token:`,
        lastToken
      );
      return lastToken;
    },
    [getLastReactionToken]
  );

  // DEBUG: Log reaction token history changes
  useEffect(() => {
    console.debug(
      'Current reaction token history:',
      Object.fromEntries(reactionTokenHistory.current)
    );
  }, [envelope]);

  return {
    getLastReactionToken,
    updateReactionToken,
    getLatestTokenFromReactions,
    processReactionUpdate,
  };
};
