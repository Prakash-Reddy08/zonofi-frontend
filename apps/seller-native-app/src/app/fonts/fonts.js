import { Platform } from 'react-native';

const fontConfig = {
  web: {
    bold: {
      fontFamily: 'Fira Sans, sans-serif',
      fontWeight: '900',
    },
    semiBold: {
      fontFamily: 'Fira Sans, sans-serif',
      fontWeight: '600',
    },
    regular: {
      fontFamily: 'Fira Sans, sans-serif',
      fontWeight: '500',
    },
    light: {
      fontFamily: 'Fira Sans, sans-serif',
      fontWeight: '300',
    },
    medium: {
      fontFamily: 'Fira Sans, sans-serif',
      fontWeight: '400',
    },
    italic: {
      fontFamily: 'Fira Sans, sans-serif',
      fontStyle: 'italic',
      fontWeight: '400',
    },
    boldItalic: {
      fontFamily: 'Fira Sans, sans-serif',
      fontStyle: 'italic',
      fontWeight: '900',
    },
    semiBoldItalic: {
      fontFamily: 'Fira Sans, sans-serif',
      fontStyle: 'italic',
      fontWeight: '600',
    },
    condensedRegular: {
      fontFamily: 'Fira Sans Condensed, sans-serif',
      fontWeight: '500',
    },
    condensedSemiBold: {
      fontFamily: 'Fira Sans Condensed, sans-serif',
      fontWeight: '600',
    },
  },
  ios: {
    bold: {
      fontFamily: 'FiraSans-Bold',
    },
    semiBold: {
      fontFamily: 'FiraSans-SemiBold',
    },
    regular: {
      fontFamily: 'FiraSans-Regular',
    },
    medium: {
      fontFamily: 'FiraSans-Medium',
    },
    light: {
      fontFamily: 'FiraSans-Light',
    },
    italic: {
      fontFamily: 'FiraSans-Italic',
    },
    boldItalic: {
      fontFamily: 'FiraSans-BoldItalic',
    },
    semiBoldItalic: {
      fontFamily: 'FiraSans-SemiBoldItalic',
    },
    condensedRegular: {
      fontFamily: 'FiraSansCondensed-Regular',
    },
    condensedSemiBold: {
      fontFamily: 'FiraSansCondensed-SemiBold',
    },
  },
  default: {
    bold: {
      fontFamily: 'FiraSans-Bold',
    },
    semiBold: {
      fontFamily: 'FiraSans-SemiBold',
    },
    regular: {
      fontFamily: 'FiraSans-Regular',
    },
    medium: {
      fontFamily: 'FiraSans-Medium',
    },
    light: {
      fontFamily: 'FiraSans-Light',
    },
    italic: {
      fontFamily: 'FiraSans-Italic',
    },
    boldItalic: {
      fontFamily: 'FiraSans-BoldItalic',
    },
    semiBoldItalic: {
      fontFamily: 'FiraSans-SemiBoldItalic',
    },
    condensedRegular: {
      fontFamily: 'FiraSansCondensed-Regular',
    },
    condensedSemiBold: {
      fontFamily: 'FiraSansCondensed-SemiBold',
    },
  },
};

export default function configureFonts(config) {
  const fonts = Platform.select({ ...fontConfig, ...config });
  return fonts;
}
