import { MessageTagKeyProps } from './get-message-data';
import { useState, useCallback, useRef, useEffect } from 'react';
import { MessageEnvelope } from '@zonofi/common';

// interface TagAction {
//   uuid: string;
//   actionTimetoken: string;
// }

// interface UseTagManagementReturn {
//   getLastActionToken: (subTag: string) => string | undefined;
//   updateActionToken: (subTag: string, token: string) => void;
//   getLatestTokenFromTags: (
//     tags: Record<string, TagAction[]>,
//     subTag: string
//   ) => string | undefined;
//   findMatchingTagKey: (
//     tags: Record<string, TagAction[]>,
//     subTag: string
//   ) => string | undefined;
// }

// export const useTagManagement = (
//   envelope: MessageEnvelope
// ): UseTagManagementReturn => {
//   // Use a ref to persist token history across renders
//   const tokenHistory = useRef<Map<string, string>>(new Map());

//   const findMatchingTagKey = useCallback(
//     (tags: Record<string, TagAction[]>, subTag: string): string | undefined => {
//       return Object.keys(tags).find((key) => {
//         try {
//           const parsed = JSON.parse(key) as MessageTagKeyProps;
//           return parsed.sub_tag === subTag;
//         } catch {
//           return false;
//         }
//       });
//     },
//     []
//   );

//   const getLatestTokenFromTags = useCallback(
//     (tags: any, subTag: string): string | undefined => {
//       const matchingKey = findMatchingTagKey(tags, subTag);
//       if (!matchingKey) return undefined;

//       const actions = tags[matchingKey];
//       if (!actions?.length) return undefined;

//       // Sort actions by timetoken in descending order and get the latest
//       return actions.sort(
//         (a, b) => Number(b.actionTimetoken) - Number(a.actionTimetoken)
//       )[0]?.actionTimetoken;
//     },
//     [findMatchingTagKey]
//   );

//   const getLastActionToken = useCallback(
//     (subTag: string): string | undefined => {
//       // First check our tracked history
//       const historicalToken = tokenHistory.current.get(subTag);
//       if (historicalToken) return historicalToken;

//       // If no historical token, check the envelope tags
//       if (envelope?.actions?.tags) {
//         return getLatestTokenFromTags(envelope?.actions?.tags, subTag);
//       }

//       return undefined;
//     },
//     [envelope?.actions?.tags, getLatestTokenFromTags]
//   );

//   const updateActionToken = useCallback((subTag: string, token: string) => {
//     tokenHistory.current.set(subTag, token);
//   }, []);

//   return {
//     getLastActionToken,
//     updateActionToken,
//     getLatestTokenFromTags,
//     findMatchingTagKey,
//   };
// };

interface TagAction {
  uuid: string;
  actionTimetoken: string;
}

interface UseTagManagementReturn {
  getLastActionToken: (subTag: string) => string | undefined;
  updateActionToken: (subTag: string, token: string) => void;
  getLatestTokenFromTags: (
    tags: Record<string, TagAction[]>,
    subTag: string
  ) => string | undefined;
  findMatchingTagKey: (
    tags: Record<string, TagAction[]>,
    subTag: string
  ) => string | undefined;
}

export const useTagManagement = (
  envelope: MessageEnvelope
): UseTagManagementReturn => {
  const tokenHistory = useRef<Map<string, string>>(new Map());
  const lastProcessedEnvelope = useRef<string>(''); // Track last processed envelope

  const findMatchingTagKey = useCallback(
    (tags: Record<string, TagAction[]>, subTag: string): string | undefined => {
      return Object.keys(tags).find((key) => {
        try {
          const parsed = JSON.parse(key) as MessageTagKeyProps;
          return parsed.sub_tag === subTag;
        } catch {
          return false;
        }
      });
    },
    []
  );

  const getLatestTokenFromTags = useCallback(
    (tags: any, subTag: string): string | undefined => {
      const matchingKey = findMatchingTagKey(tags, subTag);
      if (!matchingKey) return undefined;

      const actions = tags[matchingKey];
      if (!actions?.length) return undefined;

      return actions.sort(
        (a, b) => Number(b.actionTimetoken) - Number(a.actionTimetoken)
      )[0]?.actionTimetoken;
    },
    [findMatchingTagKey]
  );

  // Update token history when envelope changes
  useEffect(() => {
    if (!envelope?.actions?.tags) return;

    // Create a unique identifier for this envelope state
    const envelopeSignature = JSON.stringify(envelope.actions.tags);

    // Skip if we've already processed this exact envelope state
    if (envelopeSignature === lastProcessedEnvelope.current) return;

    lastProcessedEnvelope.current = envelopeSignature;

    // Update tokens for all sub_tags in the envelope
    Object.keys(envelope.actions.tags).forEach((tagKey) => {
      try {
        const parsed = JSON.parse(tagKey) as MessageTagKeyProps;
        const latestToken = getLatestTokenFromTags(
          envelope.actions.tags,
          parsed.sub_tag
        );
        if (latestToken) {
          tokenHistory.current.set(parsed.sub_tag, latestToken);
        }
      } catch (error) {
        console.warn('Failed to parse tag key:', tagKey);
      }
    });
  }, [envelope?.actions?.tags, getLatestTokenFromTags]);

  const getLastActionToken = useCallback(
    (subTag: string): string | undefined => {
      return (
        tokenHistory.current.get(subTag) ||
        (envelope?.actions?.tags
          ? getLatestTokenFromTags(envelope?.actions?.tags, subTag)
          : undefined)
      );
    },
    [envelope?.actions?.tags, getLatestTokenFromTags]
  );

  const updateActionToken = useCallback((subTag: string, token: string) => {
    tokenHistory.current.set(subTag, token);
  }, []);

  // DEBUG: Log token history changes
  useEffect(() => {
    console.debug(
      'Current token history:',
      Object.fromEntries(tokenHistory.current)
    );
  }, [envelope]);

  return {
    getLastActionToken,
    updateActionToken,
    getLatestTokenFromTags,
    findMatchingTagKey,
  };
};
