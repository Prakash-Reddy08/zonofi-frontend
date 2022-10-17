import { DarkTheme } from 'react-native-paper';
import { configureFontSize } from '../fonts/fontSize';
import configureFonts from '../fonts/fonts';

const ZonoDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    bgColor1: '#1e2326',
    bgColor2: '#3e454a',
    bgColor3: '#191e23',
    bgColor4: '#1f1f1f',
    headerBgColor: '#33383b',
    buttonColor2: '#34aa54',
    buttonColor: '#49ce8b',
    disableColor: '#2f3539',
    requiredColor: '#FF6565',
    textColor1: '#c2c3c4',
    textColor2: '#9295a5',
    textColor3: '#64e6ba',
    textColor4: '#99CFF6',
    textColor5: '#A1A3B4',
    textColor6: '#86D1FA',
    white: '#ffffff',
    black: '#000000',
    blue: '#3686c1',
    darkBlue: '#1f3f62',
    countColor: '#64C280',
    listItemColor1: '#ff7069',
    listItemColor2: '#cc9308',
    listItemColor3: '#87ced9',
    listItemColor4: '#b0cb1f',
    listItemColor5: '#ebf10d',
    listItemColor6: '#0df1c1',
    listItemColor7: '#d20df1',
    listItemColor8: '#0d5cf1',
    listItemColor9: '#f1e70d',
    listItemColor10: '#a72ea4',
    listItemColor11: '#5b6997',
    primary: '#49ce8b',
    surface: '#21222b',
    borderColor1: '#34353e',
    borderColor2: '#127BB0',
    borderColor3: '#87E2BD',
    borderColorsList: [
      '#6c46a8',
      '#99cff6',
      '#4968e8',
      '#d56451',
      '#d59351',
      '#d55193',
      '#5bbe84',
    ],
    bgInnerColorsList: [
      '#31244a',
      '#425566',
      '#242f61',
      '#572f2c',
      '#573f2c',
      '#573f2c',
      '#294e3e',
    ],
    bgColorsList: [
      '#242031',
      '#272b36',
      '#1b1f32',
      '#271c1e',
      '#241e1b',
      '#22151f',
      '#131e1a',
    ],
  },

  fonts: configureFonts(),
  fontSize: configureFontSize,
  // fonts: {
  //   ...Platform.select({
  //     web: {
  //       bold: {
  //         fontFamily: 'Fira Sans, sans-serif',
  //         fontWeight: '900',
  //       },
  //       semiBold: {
  //         fontFamily: 'Fira Sans, sans-serif',
  //         fontWeight: '600',
  //       },
  //       regular: {
  //         fontFamily: 'Fira Sans, sans-serif',
  //         fontWeight: '400',
  //       },
  //       italic: {
  //         fontFamily: 'Fira Sans, sans-serif',
  //         fontStyle: 'italic',
  //         fontWeight: '400',
  //       },
  //       boldItalic: {
  //         fontFamily: 'Fira Sans, sans-serif',
  //         fontStyle: 'italic',
  //         fontWeight: '900',
  //       },
  //       semiBoldItalic: {
  //         fontFamily: 'Fira Sans, sans-serif',
  //         fontStyle: 'italic',
  //         fontWeight: '600',
  //       },
  //     },
  //     android: {
  //       bold: {
  //         fontFamily: 'FiraSans-Bold',
  //       },
  //       semiBold: {
  //         fontFamily: 'FiraSans-SemiBold',
  //       },
  //       regular: {
  //         fontFamily: 'FiraSans-Regular',
  //       },
  //       italic: {
  //         fontFamily: 'FiraSans-Italic',
  //       },
  //       boldItalic: {
  //         fontFamily: 'FiraSans-BoldItalic',
  //       },
  //       semiBoldItalic: {
  //         fontFamily: 'FiraSans-SemiBoldItalic',
  //       },
  //     },
  //     ios: {
  //       bold: {
  //         fontFamily: 'FiraSans-Bold',
  //       },
  //       semiBold: {
  //         fontFamily: 'FiraSans-SemiBold',
  //       },
  //       regular: {
  //         fontFamily: 'FiraSans-Regular',
  //       },
  //       italic: {
  //         fontFamily: 'FiraSans-Italic',
  //       },
  //       boldItalic: {
  //         fontFamily: 'FiraSans-BoldItalic',
  //       },
  //       semiBoldItalic: {
  //         fontFamily: 'FiraSans-SemiBoldItalic',
  //       },
  //     },
  //   }),
  // },
};

export default ZonoDarkTheme;
