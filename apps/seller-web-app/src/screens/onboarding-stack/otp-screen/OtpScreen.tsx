import { useNavigate, useLocation } from 'react-router-dom';
import { OtpForm } from '@zonofi/seller-auth-stack';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import React from 'react';
import { TeamInvite } from '@zonofi/seller-rtk-store';

export const OtpScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const navigateToFirmDetails = () => {
    navigate('/firmDetails');
  };

  const navigateToLogin = (isMobile?: boolean) => {
    navigate('/login', { state: { isMobile: isMobile } });
  };

  const navigateToAddMobile = (email: string) => {
    navigate('/addMobile', { state: { email: email } });
  };
  const navigateToTeamInviteAccept = (inviteDetails: TeamInvite) => {
    navigate('/team-member-accept-invite', {
      state: { inviteDetails: inviteDetails },
    });
  };

  const navigateToGetStarted = () => {
    navigate('/get-started');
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
      <OtpForm
        value={location?.state?.userMobileNumber}
        isMobile={location?.state?.isMobile}
        fromURL={location?.state?.from}
        mfaStatus={location?.state?.mfaStatus}
        isPhoneAvailable={location?.state?.isPhoneAvailable}
        isEmailAvailable={location?.state?.isEmailAvailable}
        navigate={navigateToFirmDetails}
        navigateToLogin={navigateToLogin}
        navigateToAddMobile={navigateToAddMobile}
        navigateToTeamInviteAccept={navigateToTeamInviteAccept}
        navigateFunc={navigate}
        navigateToGetStarted={navigateToGetStarted}
      />
    </PatternedBackdrop>
  );
};
