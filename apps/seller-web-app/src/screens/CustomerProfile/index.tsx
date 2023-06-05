import { Profile } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';

export const CustomerProfileLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <Profile />
    </LinearGradient>
  );
};
