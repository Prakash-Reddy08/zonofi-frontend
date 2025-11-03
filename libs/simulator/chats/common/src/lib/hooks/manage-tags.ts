import {
  MessageActionValue,
  WidgetMessageEnvelope,
} from '@zonofi/simulator-common';
import { useCallback, useEffect, useRef } from 'react';
import { MessageTagData } from '../types';
import {
  getWorkspaceId,
  store,
  useAddMessageReactionMutation,
} from '@zonofi/simulator-store';

export const useManageTags = ({
  envelope,
  onSuccess,
}: {
  envelope: WidgetMessageEnvelope;
  onSuccess: () => void;
}) => {
  const workspaceId = getWorkspaceId(store.getState());
  const { channel, actions, timetoken, message } = envelope || {};
  const tokenHistory = useRef<Map<string, string>>(new Map());
  const lastProcessedEnvelope = useRef<string>(''); // Track last processed envelope
  const [updateTag, updateTagResponse] = useAddMessageReactionMutation();

  const findMatchingTagKey = useCallback(
    (tags: MessageActionValue, subTag: string): string | undefined => {
      return Object.keys(tags).find((key) => {
        try {
          const parsed = JSON.parse(key) as MessageTagData;
          return parsed.sub_tag === subTag;
        } catch {
          return false;
        }
      });
    },
    []
  );

  const getLatestTokenFromTags = useCallback(
    (tags: MessageActionValue, subTag: string): string | undefined => {
      const matchingKey = findMatchingTagKey(tags, subTag);
      if (!matchingKey) return undefined;

      const actions = tags[matchingKey];
      if (!actions?.length) return undefined;

      return actions
        .sort(
          (a, b) => Number(b.actionTimetoken) - Number(a.actionTimetoken)
        )[0]
        ?.actionTimetoken?.toString();
    },
    [findMatchingTagKey]
  );

  // Update token history when envelope changes
  useEffect(() => {
    if (!actions?.tags) return;

    // Create a unique identifier for this envelope state
    const envelopeSignature = JSON.stringify(actions.tags);

    // Skip if we've already processed this exact envelope state
    if (envelopeSignature === lastProcessedEnvelope.current) return;

    lastProcessedEnvelope.current = envelopeSignature;

    // Update tokens for all sub_tags in the envelope
    Object.keys(actions.tags).forEach((tagKey) => {
      try {
        const parsed = JSON.parse(tagKey) as MessageTagData;
        const latestToken = getLatestTokenFromTags(
          actions.tags,
          parsed.sub_tag
        );
        if (latestToken) {
          tokenHistory.current.set(parsed.sub_tag, latestToken);
        }
      } catch (error) {
        console.warn('Failed to parse tag key:', tagKey);
      }
    });
  }, [actions?.tags, getLatestTokenFromTags]);

  const getLastActionToken = useCallback(
    (subTag: string): string | undefined => {
      return (
        tokenHistory.current.get(subTag) ||
        (actions?.tags
          ? getLatestTokenFromTags(actions?.tags, subTag)
          : undefined)
      );
    },
    [actions?.tags, getLatestTokenFromTags]
  );

  const updateActionToken = useCallback((subTag: string, token: string) => {
    tokenHistory.current.set(subTag, token);
  }, []);

  const handleTagUpdate = (selectedTag: MessageTagData | null) => {
    if (!selectedTag?.tag || !selectedTag?.sub_tag) {
      console.warn('Skipping API call: tag or sub_tag is missing.');
      return;
    }

    // Get the last known token for this sub_tag
    const lastToken = getLastActionToken(selectedTag.sub_tag);

    updateTag({
      body: {
        channel,
        messageTimetoken: timetoken,
        type: 'tags',
        value: `{"tag":"business","sub_tag":"${selectedTag.sub_tag}"}`,
        messageId: message?._id,
        waConfigId: message?.waConfigId || '',
        actionTimeTokenForLastAction: lastToken,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    }).then(() => {
      // Only update our token history if the API call succeeds
      if (lastToken) {
        updateActionToken(selectedTag.sub_tag, lastToken);
      }
    });

    onSuccess();
  };

  useEffect(() => {
    if (updateTagResponse?.isSuccess) {
      onSuccess();
    }
  }, [updateTagResponse?.isSuccess]);

  return { handleTagUpdate, isTagLoading: updateTagResponse?.isLoading };
};
