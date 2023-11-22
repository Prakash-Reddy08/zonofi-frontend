import { AuthStackNavProps } from '../../navigation';
import { OtpScreenView, colors } from '@zonofi/zono-app';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

export const OtpVerifyScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  return (
    <LinearGradient
      colors={[colors['lightTheme'].white, colors['lightTheme'].lavenderBlue]}
      start={{ x: 0, y: 0.4 }}
      end={{ x: 0, y: 0 }}
      style={{ flex: 1 }}
    >
      <OtpScreenView navigation={navigation} route={route} />
    </LinearGradient>
  );
};
