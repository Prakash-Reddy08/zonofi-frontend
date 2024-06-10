import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LoadingSpinner } from '@zonofi/shared';
import { PatternedBackdrop } from '@zonofi/seller-design-system';
import './WAInviteAcceptScreen.css';
import {
  TrackEventType,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';

export const WAInviteAcceptScreen: React.FC<any> = () => {
  const [trackEventAPI, trackEventAPIResponse] = useTrackEventMutation();
  const [searchParams] = useSearchParams();
  const waMobileNumber = searchParams.getAll('wa')[0];
  const token = searchParams.getAll('token')[0];
  const baseUrl = getConfigValue('API_ENDPOINT');

  const redirectToWhatsApp = () => {
    if (waMobileNumber) {
      window.location.replace(`https://wa.me/${waMobileNumber}`);
    }
  };

  useEffect(() => {
    fetch(`${baseUrl}/track`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ eventType: TrackEventType.WAPP_INVITE_CLICKED }),
    });

    redirectToWhatsApp();
  }, []);

  return (
    <PatternedBackdrop>
      <LoadingSpinner size={'large'} />
    </PatternedBackdrop>
  );
};
