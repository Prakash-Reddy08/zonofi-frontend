import { hash, theme } from '@zonofi/common';

const lighten = (hex: string, amount: number) => {
  hex = hex.replace('#', '');

  const num = parseInt(hex, 16);

  let r = (num >> 16) + amount;
  let g = ((num >> 8) & 0x00ff) + amount;
  let b = (num & 0x0000ff) + amount;

  r = Math.min(255, Math.max(0, r));
  g = Math.min(255, Math.max(0, g));
  b = Math.min(255, Math.max(0, b));

  return (
    '#' +
    ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()
  );
};

export const getBackgroundColor = (title: string) => {
  const avatarBackground = theme.avatarColors;
  const bgColor = avatarBackground[hash(title, avatarBackground.length)];
  return bgColor;
};

export const getAvatarTextColor = (title: string) => {
  const colors = theme.nameColors;
  const c = colors[hash(title, colors.length)];
  return c;
};

export const getAvatarBorderColor = (title: string) => {
  const colors = theme.nameColors;
  const textColor = colors[hash(title, colors.length)];

  const borderColor = lighten(textColor, 20);

  return borderColor;
};
