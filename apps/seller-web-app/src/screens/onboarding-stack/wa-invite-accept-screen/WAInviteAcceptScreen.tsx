import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LoadingSpinner } from '@zonofi/shared';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import './WAInviteAcceptScreen.scss';
import {
  TrackEventType,
  dispatch,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';

export const WAInviteAcceptScreen: React.FC<any> = () => {
  const [trackEventAPI, trackEventAPIResponse] = useTrackEventMutation();
  const [searchParams] = useSearchParams();
  const waMobileNumber = searchParams.getAll('wa')[0];

  const redirectToWhatsApp = () => {
    // Capture event and redirect
    if (waMobileNumber) {
      window.location.replace(`https://wa.me/${waMobileNumber}`);
    }
  };

  useEffect(() => {
    trackEventAPI({ eventType: TrackEventType.WAPP_INVITE_CLICKED });
    redirectToWhatsApp();
  }, []);

  // useEffect(() => {
  //   if (trackEventAPIResponse?.isSuccess) {
  //     redirectToWhatsApp();
  //   }
  // }, [trackEventAPIResponse]);

  console.log('trackEventAPIResponse: ', trackEventAPIResponse);

  return (
    <PatternedBackdrop>
      <LoadingSpinner size={'large'} />
    </PatternedBackdrop>
  );
};
