import { colors } from './colors';
import { fonts } from './fonts';
import { ThemeConfig } from './interface';

const themeConfig: ThemeConfig = {
  light: {
    fontConfig: fonts,
    avatarColors: [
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
    ],
    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
    },
  },
};

export const theme = themeConfig.light;
