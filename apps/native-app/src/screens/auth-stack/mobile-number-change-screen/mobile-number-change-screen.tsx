import { MobileNumberChange } from '@zonofi/zono-money-auth-stack';
import {
  LinearBackgroundWrapper,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ROUTES } from '@zonofi/zono-money-helpers';

export const MobileNumberChangeScreen: React.FC<
  AuthStackNavProps<'MobileNumberChangeScreen'>
> = ({ navigation }) => {
  const navigateToOtpScreen = (otp: string, mobileNumber: string) => {
    navigation.navigate(ROUTES.OTP_SCREEN, {
      otp: otp,
      mobileNumber: mobileNumber,
    });
  };

  const navigateToOtpLockScreen = () => {
    navigation.navigate(ROUTES.OTP_LOCK_SCREEN);
  };

  return (
    <LinearBackgroundWrapper>
      <ZonoLogo align="column" />
      <MobileNumberChange
        navigateToOtpScreen={(otp, mobileNumber) => {
          navigateToOtpScreen(otp, mobileNumber);
        }}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
      />
    </LinearBackgroundWrapper>
  );
};
