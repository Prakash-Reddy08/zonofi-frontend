import React, { createContext, ReactNode } from 'react';
import { AppTheme, Theme } from '../types';

const appTheme: AppTheme = {
  dark: {
    primary: '',
    secondary: '',
  },
  light: {
    primary: '',
    secondary: '',
  },
};

export interface ThemeContextInterface {
  theme: Theme;
  toggleTheme: (variant: 'dark' | 'light') => void;
}

export const ThemeContext = createContext<ThemeContextInterface | undefined>(
  undefined
);

interface ProviderProps {
  children: ReactNode;
}

export const ThemeContextProvider = (props: ProviderProps): JSX.Element => {
  const { children } = props;

  const [currentTheme, setCurrentTheme] = React.useState(appTheme.dark);
  /**
   * @description Function to set the current theme.
   * @param response No response.
   * @returns {void}
   */
  const toggleTheme = (variant: 'dark' | 'light') => {
    variant === 'dark'
      ? setCurrentTheme(appTheme.dark)
      : setCurrentTheme(appTheme.light);
  };

  return (
    <ThemeContext.Provider value={{ theme: currentTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
