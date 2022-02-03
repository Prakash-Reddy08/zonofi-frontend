export const colors = {
  primary: {
    light: '#6200EE',
    dark: '#648DAE',
    description: 'primary color for your app, usually your brand color',
  },
  accent: {
    light: '#03DAC4',
    dark: '#388E3C',
    description:
      'secondary color for your app which complements the primary color',
  },
  background: {
    // color: '#17191F',
    color:'#21222B',
    description: 'background color for pages, such as lists',
  },
  lightGrey: {
    color: '#9295A5'
  },
  lightvioletLineargradient: {
      firstcolor: 'rgba(163, 115, 190, 0.4)',
      secondcolor: '#232630'
  },
  purpleLinearGradient: {
      firstcolor: '#7856DF',
      secondcolor: '#2A00B0'
  },
  pinkLinearGradient: {
      firstcolor: '#9A71C3',
      secondcolor: '#FF8787'
  },
  blackLinearGradient:{
      firstcolor:'#21222B',
      secondcolor:'#000000'
  },
  zonoRosePink: {
      color: '#FFCBCB'
  },
  primaryButtonBorderColor: {
      color: '#FFCBCB'
  },
  cardShadowColor: {
    // color: '#00000040'
      color: '#000000'
  },
  secondaryButtonBackgroundColor: {
      color: '#000000'
  },
  teritiaryButtonBackgroundColor: {
      firstcolor: '#CA3438',
      secondcolor: '#8645D8',
      // thirdcolor: '#9932cc'
  },
  tertiaryInputBorderColor: {
      color: '#C4C4C4'
  },
  darkGreyBorderColor: {
    color: '#34353E'
  },
  zonoWhite: {
      color: '#FFFFFF'
  },
  zono50OpacityWhite: {
    color: 'rgba(255, 255, 255, 0.5)'
  },
  rippleEffectColor: {
      color: '#FFFFFF'
  },
  textLinearGradient: {
      firstcolor: '#FA8B8C',
      secondcolor: '#A6DEFE'
  },
  surface: {
    light: '#FFFFFF',
    dark: '#121212',
    description:
      'background color for elements containing content, such as cards',
  },
  text: {
    light: '#000000',
    dark: '#FFFFFF',
    description: 'text color for content',
  },
  disabled: {
    light: '#00000042',
    dark: '#FFFFFF42',
    description: 'color for disabled elements',
  },
  placeholder: {
    light: '#00000042',
    dark: '#FFFFFF42',
    description: 'color for placeholder text, such as input placeholder',
  },
  backdrop: {
    light: '#00000080',
    dark: '#FFFFFF80',
    description: 'color for backdrops of various components such as modals',
  },
  onSurface: {
    light: '#000000',
    dark: '#FFFFFF80',
    description: 'background color for snackbars',
  },
  notification: {
    light: '#F50057',
    dark: '#F57C00',
    description: 'background color for badges',
  },
  termscolor:{
    green:'#64E6BA'
  },
  buttoncolor:{
    green:'#41A784'
  },
  christmasBrightGreen:{
    color:'#64E6BA'
  },
  cardColor: {
    color:'#21222B'
  },
  textLinearGradientColor: {
    firstColor:'#CC3334',
    secondColor: '#8546DB',
    thirdColor: '#2B9AD9'

  },
  containerColor: {
    color: '#3A3A3A'
  },
  heroColor:{
    color:'#143055'
  }
};

//   export const light = Object.keys(colors).reduce(
//     (acc, c) => ({ ...acc, [c]: colors[c].light }),
//     {}
//   );

//   export const dark = Object.keys(colors).reduce(
//     (acc, c) => ({ ...acc, [c]: colors[c].dark }),
//     {}
//   );
