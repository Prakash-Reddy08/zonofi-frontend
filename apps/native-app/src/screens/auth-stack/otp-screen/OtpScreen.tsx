import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { ROUTES, Strings } from '@zonofi/helpers';
import LinearGradient from 'react-native-linear-gradient';
import {
  colors,
  fontConfig,
  GradientText,
  LinearBackgroundWrapper,
  SVGS,
  ZonoLogo,
} from '@zonofi/design-system';
import { OtpCardForm } from '@zonofi/auth-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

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
  return (
    <LinearBackgroundWrapper headerShown={false}>
      <ZonoLogo align="row" />
      <OtpCardForm
        mobileNumber={route.params.mobileNumber}
        otpCode={route.params.otp}
        navigateToMobileNumberChangeScreen={navigateToMobileNumberChangeScreen}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
        isInvited={''}
      />
    </LinearBackgroundWrapper>
  );
};