import { isWeb } from '../functions';

const colorsWeb = {
  textPrimary: '#1D1D22',
  textSecondary: '#808285',
};

const colorsNative = {
  textPrimary: '#091E42',
  textSecondary: '#626F86',
};

const colorsCommon = {
  messageBackground: '#f7f8f9',
  messageBackgroundOwn: '#DBE9FF',
  highlight: '#33A7E8',
};

export const colors = {
  ...(isWeb() ? colorsWeb : colorsNative),
  ...colorsCommon,
};
