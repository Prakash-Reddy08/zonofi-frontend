import { hash } from '@zonofi/common';
import { isEmpty } from 'lodash';

export type AvatarSizes = 'small' | 'medium' | 'large' | 'mini' | 'x_mini';

export const avatarFontSize: Record<AvatarSizes, number> = {
  small: 14,
  medium: 24,
  large: 32,
  mini: 10,
  x_mini: 8,
};

export type AvatarVariant = 'user' | 'bot' | 'whatsapp';

export interface AvatarProps {
  id: string;
  size: AvatarSizes;
  title: string;
  variant: AvatarVariant;
  emojiId?: string;
  imgUrl?: string;
}

export const avatarBackground = [
  '#C8FAF9',
  '#E8D6FE',
  '#FEE2BE',
  '#E5F9B3',
  '#CDFAE4',
  '#F9D5FE',
  '#BEEBFC',
  '#FFDAEE',
  '#FDF7BC',
  '#DDDEFF',
  '#FFE1D9',
  '#E5EFFF',
];

export const getBackgroundColor = (title: string) => {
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
