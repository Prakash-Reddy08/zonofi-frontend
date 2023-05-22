import { useNavigation, useRoute } from '@react-navigation/native';
import { OtpForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';

export const OtpScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute() as any;

  const navigateToFirmDetails = () => {
    // @ts-ignore
    navigation.navigate('firmDetails');
  };

  const navigateToLogin = (isMobile?: boolean) => {
    // @ts-ignore
    navigation.navigate('login', { isMobile: isMobile });
  };

  const navigateToAddMobile = (email: string) => {
    // @ts-ignore
    navigation.navigate('addMobile', { email: email });
  };

  return (
    <PatternedBackdrop showFooter={true}>
      <OtpForm
        value={route?.params?.value}
        isMobile={route?.params?.isMobile}
        navigate={navigateToFirmDetails}
        navigateToLogin={navigateToLogin}
        navigateToAddMobile={navigateToAddMobile}
      />
    </PatternedBackdrop>
  );
};
