import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LoadingSpinner } from '@zonofi/shared';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import './WAInviteAcceptScreen.scss';

export const WAInviteAcceptScreen: React.FC<any> = () => {
  const [searchParams] = useSearchParams();
  const waMobileNumber = searchParams.getAll('wa')[0];

  console.log('waMobileNumber: ', waMobileNumber);

  const redirectToWhatsApp = () => {
    // Capture event and redirect
    if (waMobileNumber) {
      window.location.replace(`https://wa.me/${waMobileNumber}`);
    }
  };

  useEffect(() => {
    redirectToWhatsApp();
  }, []);

  return (
    <PatternedBackdrop>
      <LoadingSpinner size={'large'} />
    </PatternedBackdrop>
  );
};
