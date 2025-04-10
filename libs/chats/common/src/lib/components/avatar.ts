import { hash, theme } from '@zonofi/common';

export const getBackgroundColor = (title: string) => {
  const avatarBackground = theme.avatarColors;
  const bgColor = avatarBackground[hash(title, avatarBackground.length)];
  return bgColor;
};
