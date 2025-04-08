import { isEmpty } from 'lodash';

export const getEmojiFromUnicode = (emojiId: string) => {
  if (!isEmpty(emojiId)) {
    const emojiChar = emojiId
      .split('-')
      .map((code) => String.fromCodePoint(parseInt(code, 16)))
      .join('');
    return emojiChar;
  }
  return '';
};

export const getUnicodeFromEmoji = (emoji: string) => {
  return Array.from(emoji)
    .map((char) => char.codePointAt(0)?.toString(16))
    .join('-');
};
