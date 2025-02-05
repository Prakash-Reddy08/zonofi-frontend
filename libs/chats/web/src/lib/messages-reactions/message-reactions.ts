export const useMessageReactions = () => {
  const isUnifiedId = (id: string) => /^[a-f0-9]+$/.test(id);

  const emojiToUnified = (emoji: string) =>
    [...emoji].map((char) => char.codePointAt(0)?.toString(16)).join('-');

  const getValidUnifiedId = (emojiId: string) => {
    return isUnifiedId(emojiId) ? emojiId : emojiToUnified(emojiId);
  };
  return {
    getValidUnifiedId
  };
};
