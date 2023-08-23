import React, { useContext } from 'react';
import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Container } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';

export const SettingsLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { width, height } = Dimensions.get('window');
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
        maxHeight: '90vh',
      }}
    >
      <Container />
    </LinearGradient>
  );
};
