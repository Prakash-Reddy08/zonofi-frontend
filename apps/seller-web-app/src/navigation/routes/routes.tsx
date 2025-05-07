import React, { Suspense, useCallback, useEffect } from 'react';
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
import Intercom from '@intercom/messenger-js-sdk';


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
  const userData = useAppSelector(getUser);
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
      {  getUserChannelGroups({ sellerWorkspaceId: workspaceId });

      Intercom({
        app_id: 'orq3qg0n',
        user_id: userData?.id, // IMPORTANT: Replace "user.id" with the variable you use to capture the user's ID
        name: userData?.firstName + ' ' + userData?.lastName, // IMPORTANT: Replace "user.name" with the variable you use to capture the user's name
        email: userData?.email, // IMPORTANT: Replace "user.email" with the variable you use to capture the user's email
        // created_at: userData?., // IMPORTANT: Replace "user.createdAt" with the variable you use to capture the user's sign-up date in a Unix timestamp (in seconds) e.g. 1704067200
      });}
  }, [workspaceId, isAuthenticated]);


 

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
