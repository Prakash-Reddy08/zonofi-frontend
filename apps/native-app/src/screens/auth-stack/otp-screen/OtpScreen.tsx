import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { ROUTES, Strings } from '@zonofi/zono-money-helpers';
import LinearGradient from 'react-native-linear-gradient';
import {
  colors,
  fontConfig,
  GradientText,
  LinearBackgroundWrapper,
  SVGS,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import { OtpCardForm } from '@zonofi/zono-money-auth-stack';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  const navigateToMobileNumberChangeScreen = () => {
    navigation.navigate(ROUTES.MOBILE_NUMBER_CHANGE_SCREEN);
  };
  const navigateToOtpLockScreen = () => {
    navigation.navigate(ROUTES.OTP_LOCK_SCREEN);
  };
  const navigateToLoginScreen = () => {
    navigation.navigate(ROUTES.LOGIN_SCREEN);
  };
  return (
    <LinearBackgroundWrapper headerShown={false}>
      <ZonoLogo align="row" />
      <OtpCardForm
        mobileNumber={route.params.mobileNumber}
        otpCode={route.params.otp}
        navigateToMobileNumberChangeScreen={navigateToMobileNumberChangeScreen}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
        navigateToLoginScreen={navigateToLoginScreen}
        isInvited={''}
      />
    </LinearBackgroundWrapper>
  );
};
