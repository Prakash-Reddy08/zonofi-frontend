import { AuthStackNavProps } from '@zonofi/zono-app';
import { OtpScreenView, colors, globalStyles } from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';

export const OtpVerifyScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = () => {
  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <OtpScreenView />
    </View>
  );
};
