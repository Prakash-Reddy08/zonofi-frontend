import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ROUTES } from '@zonofi/helpers';
import { LinearBackgroundWrapper, ZonoLogo } from '@zonofi/design-system';
import { OtpCardForm } from '@zonofi/field-collection-auth-stack';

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
      <ZonoLogo align="fieldCollectionRow" />
      <OtpCardForm
        mobileNumber={route?.params?.mobileNumber ?? '03940394'}
        otpCode={route?.params?.otp ?? '0349504'}
        navigateToMobileNumberChangeScreen={navigateToMobileNumberChangeScreen}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
        navigateToLoginScreen={navigateToLoginScreen}
        isInvited={''}
      />
    </LinearBackgroundWrapper>
  );
};
