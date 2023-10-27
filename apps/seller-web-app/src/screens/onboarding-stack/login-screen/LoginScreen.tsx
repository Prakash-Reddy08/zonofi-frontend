import { LoginForm, OnboardingForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import {
  dispatch,
  getEmailOtp,
  getIsAuthenticated,
  getIsInvite,
  getOtp,
  getToken,
  logOut,
  useAppSelector,
  useLogoutMutation,
} from '@zonofi/seller-rtk-store';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';

export const LoginScreen: React.FC = () => {
  const isInvite = useAppSelector(getIsInvite);
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  const mobileOtpFromStore = useAppSelector(getOtp);
  const emailOtpFromStore = useAppSelector(getEmailOtp);

  useEffect(() => {
    if (
      !isAuthenticated &&
      (mobileOtpFromStore !== '' || emailOtpFromStore !== '')
    ) {
      dispatch(logOut());
    }
  }, []);

  const navigateToOtpScreen = (
    value: string,
    isMobile?: boolean,
    mfaStatus?: boolean,
    isPhoneAvailable?: boolean,
    isEmailAvailable?: boolean
  ) => {
    if (mfaStatus) {
      navigate(isPhoneAvailable && isEmailAvailable ? '/mfa-otp' : '/otp', {
        state: {
          value: value,
          isMobile: isMobile,
          from: location?.state?.refUrl,
          mfaStatus: mfaStatus,
          isPhoneAvailable: isPhoneAvailable,
          isEmailAvailable: isEmailAvailable,
        },
      });
    } else {
      navigate('/otp', {
        state: {
          value: value,
          isMobile: isMobile,
          from: location?.state?.refUrl,
        },
      });
    }
  };

  if (isAuthenticated) {
    return (
      <Navigate
        to={ALL_ROUTES.HOME_PAGE.path}
        replace
        state={{ refUrl: location.pathname + location.search }}
      />
    );
  }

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
