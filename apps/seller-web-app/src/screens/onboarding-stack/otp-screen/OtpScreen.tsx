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

  React.useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      // Set a flag in localStorage to indicate that a refresh is happening
      localStorage.setItem('refreshing', 'true');
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  React.useEffect(() => {
    // Check if a refresh has occurred
    const refreshing = localStorage.getItem('refreshing');
    if (refreshing) {
      // Remove the flag from localStorage
      localStorage.removeItem('refreshing');
      // Redirect to the login screen
      navigateToLogin();
    }
  }, [navigation]);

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
