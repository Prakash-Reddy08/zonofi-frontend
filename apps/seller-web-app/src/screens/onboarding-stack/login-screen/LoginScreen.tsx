import { LoginForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute() as any;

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
