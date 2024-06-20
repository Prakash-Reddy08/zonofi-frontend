interface Font {
  fontFamily: string;
  fontWeight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
  fontStyle?: 'italic' | 'normal';
}

type FontConfigTypes =
  | 'regular'
  | 'bold'
  | 'semiBold'
  | 'medium'
  | 'light'
  | 'black'
  | 'italic';

export type FontConfig = Record<FontConfigTypes, Font>;

interface TextTheme {
  primary: string;
  secondary: string;
  highlight: string;
}

interface MessageTheme {
  background: {
    sender: string;
    receiver: string;
  };
}

interface Theme {
  fontConfig: FontConfig;
  avatarColors: string[];
  nameColors: string[];
  text: TextTheme;
  message: MessageTheme;
}

type ThemesTypes = 'light';

export type ThemeConfig = Record<ThemesTypes, Theme>;
