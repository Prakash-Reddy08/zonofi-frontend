import { useNavigate, useLocation } from 'react-router-dom';
import { OtpForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React, { useState } from 'react';
import { TeamInvite } from '@zonofi/seller-rtk-store';

export const OtpScreen: React.FC = () => {
  const navigateToFunction = useNavigate();
  const location = useLocation();
  const [animationClass, setAnimationClass] = useState('fade-in-right');

  const navigateWithAnimation = (url, state = {}) => {
    setAnimationClass('fade-out-left');
    setTimeout(() => {
      navigateToFunction(url, { replace: true, state });
    }, 400);
  };

  const navigateToFirmDetails = () => {
    navigateWithAnimation('/firmDetails');
  };

  const navigateToLogin = (isMobile?: boolean) => {
    navigateWithAnimation('/login', { state: { isMobile: isMobile } });
  };

  const navigateToAddMobile = (email: string) => {
    navigateWithAnimation('/addMobile', { state: { email: email } });
  };
  const navigateToTeamInviteAccept = (inviteDetails: TeamInvite) => {
    navigateWithAnimation('/team-member-accept-invite', {
      state: { inviteDetails: inviteDetails },
    });
  };

  const navigateToGetStarted = () => {
    navigateWithAnimation('/get-started');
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
  }, [location]);

  return (
    <PatternedBackdrop showFooter={true}>
      <div className={animationClass}>
        <OtpForm
          navigateFunction={navigateWithAnimation}
          navigateToFirmDetails={navigateToFirmDetails}
          navigateToLogin={navigateToLogin}
          navigateToAddMobile={navigateToAddMobile}
          navigateToTeamInviteAccept={navigateToTeamInviteAccept}
          navigateToGetStarted={navigateToGetStarted}
        />
      </div>
    </PatternedBackdrop>
  );
};
