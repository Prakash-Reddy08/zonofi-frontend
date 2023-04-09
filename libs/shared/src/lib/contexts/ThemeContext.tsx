import { string } from 'prop-types';
import React, { createContext, ReactNode } from 'react';
import { AppTheme, Theme } from '../types';

const appTheme: AppTheme = {
  dark: {
    primary: '#00C17F',
    secondary: '#46917C',
    text: {
      primary: '#FFFFFF',
      secondary: '#9295A5',
    },
    background: {
      primary: '#21222B',
      secondary: '#2D2F39',
      teritiary: '#373A46',
      quaternary: '#34353E',
    },
    icon: {
      primary: '#4ca6d0',
      secondary: '#9295a5',
      teritiary: '#6BBE4D',
      teritiary20: '#6BBE4D33',
    },
    highlight: {
      primary: '#34353E',
      secondary: '#FFFFFF',
    },
    card: {
      primary: '#E2E9F0',
      secondary: '#5AAD3C33',
      teritiary: '#D0595933',
      quaternary: '#F5F8FB',
    },
    sideBar: {
      primary: '#2d2f39',
      secondary: '#64e6ba',
    },
    linearGradient: {
      primary: '#21222B',
      secondary: '#000000',
    },
    header: {
      primary: '#21222B',
    },
    fontConfig: {
      bold: {
        fontFamily: 'FiraSans-Bold',
        fontWeight: '900' as '900',
      },
      semiBold: {
        fontFamily: 'FiraSans-SemiBold',
        fontWeight: '600' as '600',
      },
      regular: {
        fontFamily: 'Fira Sans',
        fontWeight: '500' as '500',
      },
      medium: {
        fontFamily: 'FiraSans-Medium',
        fontWeight: '400' as '400',
      },
      light: {
        fontFamily: 'FiraSans-Light',
        fontWeight: '300' as '300',
      },
      italic: {
        fontFamily: 'FiraSans-Italic',
        fontWeight: '400' as '400',
      },
      boldItalic: {
        fontFamily: 'FiraSans-BoldItalic',
        fontWeight: '900' as '900',
      },
      semiBoldItalic: {
        fontFamily: 'FiraSans-SemiBoldItalic',
        fontWeight: '600' as '600',
      },
      condensedRegular: {
        fontFamily: 'FiraSansCondensed-Regular',
        fontWeight: '500' as '500',
      },
      condensedSemiBold: {
        fontFamily: 'FiraSansCondensed-SemiBold',
        fontWeight: '600' as '600',
      },
    },
  },
  light: {
    primary: '#F39C26',
    secondary: '#4481B4',
    text: {
      primary: '#1D1D22',
      secondary: '#79818E',
    },
    background: {
      primary: '#FFFFFF',
      secondary: '#FFFFFF',
      teritiary: '#ECF2F7',
      quaternary: '#E9F0F7',
    },
    icon: {
      primary: '#F39C26',
      secondary: '#808285',
      teritiary: '#6BBE4D',
      teritiary20: '#6BBE4D33',
    },
    highlight: {
      primary: '#F5993E',
      secondary: '#F5993E',
    },
    card: {
      primary: '#E2E9F0',
      secondary: '#5AAD3C33',
      teritiary: '#D0595933',
      quaternary: '#F5F8FB',
    },
    sideBar: {
      primary: '#FFFFFF',
      secondary: '#F39C26',
    },
    linearGradient: {
      primary: '#ECF0F5',
      secondary: '#FFFFFF',
    },
    header: {
      primary: '#ECF2F7',
    },
    fontConfig: {
      bold: {
        fontFamily: 'Segoe-UI-Bold',
        fontWeight: '900' as '900',
      },
      semiBold: {
        fontFamily: '',
        fontWeight: '600' as '600',
      },
      regular: {
        fontFamily: '',
        fontWeight: '500' as '500',
      },
      medium: {
        fontFamily: '',
        fontWeight: '400' as '400',
      },
      light: {
        fontFamily: '',
        fontWeight: '300' as '300',
      },
      italic: {
        fontFamily: '',
        fontWeight: '400' as '400',
      },
      boldItalic: {
        fontFamily: '',
        fontWeight: '900' as '900',
      },
      semiBoldItalic: {
        fontFamily: '',
        fontWeight: '600' as '600',
      },
      condensedRegular: {
        fontFamily: '',
        fontWeight: '500' as '500',
      },
      condensedSemiBold: {
        fontFamily: '',
        fontWeight: '600' as '600',
      },
    },
  },
};

export interface ThemeContextInterface {
  theme: Theme;
  toggleTheme: () => void;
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
  const toggleTheme = () => {
    currentTheme === appTheme.dark
      ? setCurrentTheme(appTheme.light)
      : setCurrentTheme(appTheme.dark);
  };

  return (
    <ThemeContext.Provider value={{ theme: currentTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
