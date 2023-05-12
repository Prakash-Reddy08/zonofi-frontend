import { OtpForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigator';
import React from 'react';

export const OtpScreen: React.FC<OnboardingStackNavProps<'otp'>> = ({
  navigation,
  route,
}) => {
  const navigateToFirmDetails = () => {
    navigation.navigate('firmDetails');
  };
  return (
    <PatternedBackdrop showFooter={true}>
      <OtpForm
        value={route?.params?.value}
        isMobile={route?.params?.isMobile}
        navigate={navigateToFirmDetails}
      />
    </PatternedBackdrop>
  );
};
