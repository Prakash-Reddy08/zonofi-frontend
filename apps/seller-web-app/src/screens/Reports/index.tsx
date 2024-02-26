import React, { useContext } from 'react';
import { Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SalesReport, Reports } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

export const ReportsLayout = () => {
  const { width, height } = Dimensions.get('window');
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPod = useGetConnectedPOD();

  return (
    <LinearGradient
      style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
    >
      {connectedPod?.pod === 'pharmConnect' ? <SalesReport /> : <Reports />}
    </LinearGradient>
  );
};
