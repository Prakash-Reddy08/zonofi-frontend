import { LoginForm, OnboardingForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getIsInvite, useAppSelector } from '@zonofi/seller-rtk-store';

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute() as any;
  const isInvite = useAppSelector(getIsInvite);

  const navigateToOtpScreen = (value: string, isMobile?: boolean) => {
    // @ts-ignore
    navigation.navigate('otp', {
      value: value,
      isMobile: isMobile,
    });
  };

  return (
    <PatternedBackdrop showFooter={true}>
      {isInvite ? (
        <OnboardingForm
          navigateToOtpScreen={navigateToOtpScreen}
          mobileLogin={route.params?.isMobile}
        />
      ) : (
        <LoginForm navigateToOtpScreen={navigateToOtpScreen} />
      )}
    </PatternedBackdrop>
  );
};
