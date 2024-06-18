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

interface Theme {
  fontConfig: FontConfig;
  avatarColors: string[];
  text: { primary: string; secondary: string };
}

type ThemesTypes = 'light';

export type ThemeConfig = Record<ThemesTypes, Theme>;
