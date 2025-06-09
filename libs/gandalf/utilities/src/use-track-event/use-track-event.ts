import {
  useAppSelector,
  getToken,
  JTBDEventType,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';

// Define a type for event data
export type TrackEventData = {
  [key: string]: unknown;
};

// Add type for window.dataLayer
interface WindowWithDataLayer extends Window {
  dataLayer?: Array<Record<string, unknown>>;
}

export const useEventTracking = () => {
  const token = useAppSelector(getToken);
  const baseUrl = getConfigValue('API_ENDPOINT');
  const userData = useAppSelector(getUserData);
  const userDataForMixpanel = {
    user_id: userData?.id,
    email: userData?.email,
    name: userData?.firstName + ' ' + userData?.lastName,
    sellerWorkspaceId: userData?.workspaceId,
    phoneNumber: userData?.mobile,
  };

  const trackEvent = (event: JTBDEventType, data: TrackEventData) => {
    fetch(`${baseUrl}/track`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        eventType: event,
        event: { ...data, ...userDataForMixpanel },
      }),
    });

    // GTM event tracking
    if (
      typeof window !== 'undefined' &&
      (window as WindowWithDataLayer).dataLayer
    ) {
      ((window as WindowWithDataLayer).dataLayer || [])!.push({
        event,
        data: {
          ...data,
          ...userDataForMixpanel,
        },
      });
    }
  };

  return {
    trackEvent,
  };
};
