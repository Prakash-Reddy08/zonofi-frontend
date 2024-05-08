import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Settings } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';

export const SettingsLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      // @ts-ignore
      style={{
        flex: 1,
        maxHeight: '90vh',
      }}
    >
      <Settings />
    </LinearGradient>
  );
};
