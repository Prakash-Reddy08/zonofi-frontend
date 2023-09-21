import { LoginForm, OnboardingForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { getIsInvite, useAppSelector } from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate } from 'react-router-dom';

export const LoginScreen: React.FC = () => {
  const isInvite = useAppSelector(getIsInvite);
  const navigate = useNavigate();
  const location = useLocation();

  const navigateToOtpScreen = (value: string, isMobile?: boolean) => {
    navigate('/otp', {
      state: {
        value: value,
        isMobile: isMobile,
        from: location?.state?.refUrl
      },
    });
  };

  return (
    <PatternedBackdrop showFooter={true}>
      {isInvite ? (
        <OnboardingForm
          navigateToOtpScreen={navigateToOtpScreen}
          mobileLogin={location?.state?.isMobile}
        />
      ) : (
        <LoginForm navigateToOtpScreen={navigateToOtpScreen} />
      )}
    </PatternedBackdrop>
  );
};
