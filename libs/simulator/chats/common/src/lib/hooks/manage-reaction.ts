import { WidgetMessageEnvelope } from '@zonofi/simulator-common';
import {
  getWaConfigId,
  getWorkspaceId,
  store,
  useAddMessageReactionMutation,
  useAppSelector,
} from '@zonofi/simulator-store';
import { useCallback, useEffect, useRef } from 'react';
import { isEmpty } from 'lodash';

export const useManageReaction = (envelope: WidgetMessageEnvelope) => {
  const workspaceId = getWorkspaceId(store.getState());
  const {
    actions,
    message,
    channel: channelId,
    timetoken: messageTimetoken,
  } = envelope || {};
  const reactions = actions?.['reaction'] || {};

  const waConfigFromStore = useAppSelector(getWaConfigId);
  const { waConfig, waConfigId: msgWaConfigId, _id: msgId } = message || {};
  const [addMessageReaction] = useAddMessageReactionMutation();

  const waConfigId = waConfigFromStore || msgWaConfigId || waConfig?.id || '';
  const reactionTokenHistory = useRef<Map<string, string>>(new Map());
  const lastProcessedReactions = useRef<string>('');

  const getLatestTokenFromReactions = useCallback(
    (emojiId: string): string | undefined => {
      const actions = reactions?.[emojiId];
      if (!actions?.length) return undefined;

      // Sort by timetoken in descending order and get the latest
      return actions
        .sort(
          (a, b) => Number(b.actionTimetoken) - Number(a.actionTimetoken)
        )[0]
        ?.actionTimetoken?.toString();
    },
    []
  );

  // Update token history when envelope reactions change
  useEffect(() => {
    if (!reactions || isEmpty(reactions)) return;

    // Create a unique identifier for current reactions state
    const reactionSignature = JSON.stringify(reactions);

    // Skip if we've already processed this exact reactions state
    if (reactionSignature === lastProcessedReactions.current) return;

    lastProcessedReactions.current = reactionSignature;

    // Update tokens for all emojis in the reactions
    Object.keys(reactions).forEach((emojiId) => {
      const latestToken = getLatestTokenFromReactions(emojiId);
      if (latestToken) {
        reactionTokenHistory.current.set(emojiId, latestToken);
      }
    });
  }, [getLatestTokenFromReactions]);

  const getLastReactionToken = useCallback(
    (emojiId: string): string | undefined => {
      // First check our tracked history
      const historicalToken = reactionTokenHistory.current.get(emojiId);
      if (historicalToken) return historicalToken;

      // If no historical token, check the envelope reactions
      if (reactions) {
        return getLatestTokenFromReactions(emojiId);
      }

      return undefined;
    },
    [getLatestTokenFromReactions]
  );

  const updateReactionToken = useCallback((emojiId: string, token: string) => {
    reactionTokenHistory.current.set(emojiId, token);
  }, []);

  const processReactionUpdate = useCallback(
    (emojiId: string): string | undefined => {
      const lastToken = getLastReactionToken(emojiId);
      console.debug(
        `Processing reactions update for emoji ${emojiId} with last token:`,
        lastToken
      );
      return lastToken;
    },
    [getLastReactionToken]
  );

  const handleReaction = useCallback(
    async (reaction: string) => {
      const lastActionToken = processReactionUpdate(reaction);

      addMessageReaction({
        body: {
          channel: channelId,
          messageTimetoken: messageTimetoken,
          type: 'reaction',
          value: reaction,
          messageId: msgId,
          waConfigId: waConfigId,
          actionTimeTokenForLastAction: lastActionToken,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      })
        .unwrap()
        .then(() => {
          if (lastActionToken) updateReactionToken(reaction, lastActionToken);
        })
        .catch((error) => console.error('Error selecting emoji:', error));
    },
    [
      addMessageReaction,
      channelId,
      messageTimetoken,
      msgId,
      processReactionUpdate,
      updateReactionToken,
      waConfigId,
      workspaceId,
    ]
  );

  return { handleReaction };
};
