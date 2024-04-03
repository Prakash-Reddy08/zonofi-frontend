import React, { useContext } from 'react';
import './WAInviteAcceptScreen.scss';
import { useSearchParams } from 'react-router-dom';
import { ThemeContext } from '@zonofi/shared';
import { PatternedBackdrop } from '@zonofi/seller-design-system';

export const WAInviteAcceptScreen: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;
  const [searchParams] = useSearchParams();
  const waMobileNumber = searchParams.getAll('wa')[0];

  console.log('waMobileNumber: ', waMobileNumber);

  const redirectToWhatsApp = () => {
    // Capture event and redirect
    if (waMobileNumber) {
      window.location.replace(`https://wa.me/${waMobileNumber}`);
    }
  };

  return (
    <PatternedBackdrop>
      <button
        onClick={redirectToWhatsApp}
        className="wa-invite-btn"
        style={theme.fontConfig.regular}
      >
        Continue to Chat
      </button>
    </PatternedBackdrop>
  );
};
