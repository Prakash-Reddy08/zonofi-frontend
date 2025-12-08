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

interface ChatTheme {
  message: {
    background: {
      sender: string;
      receiver: string;
      failure: string;
      internalNote: string;
    };
  };
  reply: {
    background: {
      sender: string;
      receiver: string;
    };
  };
  dateSeparator: string;
  header: string;
  input: {
    container: string;
    background: string;
    internalNote: string;
  };
  unreadCount: { background: string; text: string };
}

interface Theme {
  fontConfig: FontConfig;
  avatarColors: string[];
  nameColors: string[];
  borderColors: string[];
  text: TextTheme;
  chat: ChatTheme;
}

type ThemesTypes = 'light';

export type ThemeConfig = Record<ThemesTypes, Theme>;
