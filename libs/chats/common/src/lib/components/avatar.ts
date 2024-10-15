import { hash, theme } from '@zonofi/common';
import { isEmpty } from 'lodash';

export const getBackgroundColor = (title: string) => {
  const avatarBackground = theme.avatarColors;
  const bgColor = avatarBackground[hash(title, avatarBackground.length)];
  return bgColor;
};

export const getEmojiFromId = (emojiId: string) => {
  if (!isEmpty(emojiId)) {
    const emojiChar = emojiId
      .split('-')
      .map((code) => String.fromCodePoint(parseInt(code, 16)))
      .join('');
    return emojiChar;
  }
  return '';
};
