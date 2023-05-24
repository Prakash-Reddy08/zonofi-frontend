import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { AddMobileForm } from '@zonofi/seller-auth-stack';
import { useNavigation, useRoute } from '@react-navigation/native';

export const AddMobileScreen: React.FC = () => {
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
    <PatternedBackdrop>
      <AddMobileForm
        email={route.params?.email}
        navigateToOtpScreen={navigateToOtpScreen}
      />
    </PatternedBackdrop>
  );
};
