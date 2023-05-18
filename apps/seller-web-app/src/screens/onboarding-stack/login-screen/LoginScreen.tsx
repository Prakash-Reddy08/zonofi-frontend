import { LoginForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigator';
import React from 'react';

export const LoginScreen: React.FC<OnboardingStackNavProps<'login'>> = ({
  navigation,
  route,
}) => {
  const navigateToOtpScreen = (value: string, isMobile?: boolean) => {
    // @ts-ignore
    navigation.navigate('otp', {
      value: value,
      isMobile: isMobile,
    });
  };

  return (
    <PatternedBackdrop showFooter={true}>
      <LoginForm
        navigateToOtpScreen={navigateToOtpScreen}
        mobileLogin={route.params?.isMobile}
      />
    </PatternedBackdrop>
  );
};
