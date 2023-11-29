import React, { useEffect, useState } from 'react';
import { DualOtpForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import { TeamInvite } from '@zonofi/seller-rtk-store';

export const DualOtpScreen: React.FC = () => {
  const navigateToFunction = useNavigate();
  const location = useLocation();
  const [animationClass, setAnimationClass] = useState('fade-in-right');

  const navigateWithAnimation = (url, state = {}) => {
    sessionStorage.removeItem('pageVisited');
    setAnimationClass('fade-out-left');
    setTimeout(() => {
      navigateToFunction(url, { replace: true, state });
    }, 500);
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

  useEffect(() => {
    if (sessionStorage.getItem('pageVisited')) {
      console.log('navigating due to reload');
      // Redirect to the login screen
      navigateToLogin();
    } else {
      sessionStorage.setItem('pageVisited', 'true');
    }
  }, []);

  return (
    <PatternedBackdrop showFooter={true}>
      <div className={animationClass}>
        <DualOtpForm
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
