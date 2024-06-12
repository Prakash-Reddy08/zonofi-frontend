import { useNavigate, useLocation } from 'react-router-dom';
import { OtpForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React, { useEffect, useState } from 'react';
import { TeamInvite } from '@zonofi/seller-rtk-store';

export const OtpScreen: React.FC = () => {
  const navigateToFunction = useNavigate();
  const location = useLocation();
  const [animationClass, setAnimationClass] = useState('fade-in-right');

  const navigateWithAnimation = (url, state = {}) => {
    sessionStorage.removeItem('pageVisited');
    setAnimationClass('fade-out-left');
    setTimeout(() => {
      navigateToFunction(url, state);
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

  const navigateToPrincipalInvite = () => {
    navigateWithAnimation('/principal-invite');
  };

  // const navigateToGetStarted = () => {
  //   navigateWithAnimation('/get-started');
  // };

  // useEffect(() => {
  //   if (sessionStorage.getItem('pageVisited')) {
  //     console.log('navigating due to reload');
  //     // Redirect to the login screen
  //     navigateToLogin();
  //   } else {
  //     sessionStorage.setItem('pageVisited', 'true');
  //   }
  // }, []);

  return (
    <PatternedBackdrop showFooter={true}>
      <div className={animationClass}>
        <OtpForm
          navigateFunction={navigateWithAnimation}
          navigateToFirmDetails={navigateToFirmDetails}
          navigateToLogin={navigateToLogin}
          navigateToAddMobile={navigateToAddMobile}
          navigateToTeamInviteAccept={navigateToTeamInviteAccept}
          navigateToPrincipalInvite={navigateToPrincipalInvite}
        />
      </div>
    </PatternedBackdrop>
  );
};
