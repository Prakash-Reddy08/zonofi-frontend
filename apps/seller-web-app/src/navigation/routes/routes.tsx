import React, { useCallback, useEffect } from 'react';
import moment from 'moment-timezone';
import {
  TrackEventType,
  dispatch,
  getIsAuthenticated,
  getIsSessionStarted,
  getLogInTracked,
  getUser,
  getUserId,
  getWorkspaceId,
  getWorkspaceTimezone,
  updateIsSessionStarted,
  useAppSelector,
  useLazyGetUserChannelGroupsQuery,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import Navigator from '../navigator/app-navigator';
import chameleon from '@chamaeleonidae/chmln';
import usertour from 'usertour.js';

function Routes() {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceTimezone = useAppSelector(getWorkspaceTimezone);
  const userId = useAppSelector(getUserId);
  const user = useAppSelector(getUser);

  useEffect(() => {
    if (workspaceTimezone) {
      moment.tz.setDefault(workspaceTimezone);
    }
  }, [workspaceTimezone]);

  const loginTracked = useAppSelector(getLogInTracked);
  const isSessionStarted = useAppSelector(getIsSessionStarted);
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  const [trackEventAPI] = useTrackEventMutation();
  const [getUserChannelGroups] = useLazyGetUserChannelGroupsQuery();

  const trackSessionStart = useCallback(() => {
    trackEventAPI({ eventType: TrackEventType.SESSION_START });
    dispatch(updateIsSessionStarted(true));
  }, [trackEventAPI]);

  const trackSessionEnd = useCallback(() => {
    dispatch(updateIsSessionStarted(false));
    trackEventAPI({ eventType: TrackEventType.SESSION_END });
  }, [trackEventAPI]);

  React.useEffect(() => {
    if (isAuthenticated && !loginTracked && !isSessionStarted) {
      trackSessionStart();
    }
  }, [isAuthenticated, isSessionStarted, loginTracked]);

  useEffect(() => {
    const handleBeforeUnload = async (event) => {
      event.preventDefault();
      trackSessionEnd();
    };
    window.addEventListener('pagehide', handleBeforeUnload);
    return () => {
      window.removeEventListener('pagehide', handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated)
      getUserChannelGroups({ sellerWorkspaceId: workspaceId });
  }, [workspaceId, isAuthenticated]);

  useEffect(() => {
    // Initialize Chameleon
    chameleon.init('SsgAKbeHJt2dy93hKUjO74rOamkHpAhsWy0KoWrXX4n5wi-1TVwwZ-FNU73WoBeUFPllb3', { fastUrl: 'https://fast.chameleon.io/' });

    usertour.init('cm93rer4908wdvqhtn1j2tcja');
    usertour.identifyAnonymous();
    
    if (isAuthenticated && userId) {
      // Chameleon user identification
      chameleon.identify(userId, {
        email: user?.email,
        name: user?.fullName,
      });
    }
  }, [isAuthenticated, userId, user]);

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || 'unknown-web-user',
    suppressLeaveEvents: true,
    logVerbosity: true,
  });

  return (
    <PubNubProvider client={pubnub}>
      <Navigator />
    </PubNubProvider>
  );
}

export default Routes;
