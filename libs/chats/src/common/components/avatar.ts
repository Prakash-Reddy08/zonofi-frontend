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

export const getNameInitials = (name: string): string => {
  if (!name || !name.length) return '';
  const nameSplit = name.split(' ').filter((x) => !isEmpty(x));
  const initials =
    nameSplit.length === 1
      ? nameSplit[0].substring(0, 2)
      : nameSplit[0][0] + nameSplit[1][0];
  return initials.toUpperCase();
};
