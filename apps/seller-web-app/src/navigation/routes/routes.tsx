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
import { finService } from '@zonofi/shared';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import Navigator from '../navigator/app-navigator';
import { useLocation } from 'react-router-dom';
import Intercom from '@intercom/messenger-js-sdk';
import mixpanel from "mixpanel-browser";
import { isEmpty } from 'lodash';

function Routes() {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceTimezone = useAppSelector(getWorkspaceTimezone);
  const userId = useAppSelector(getUserId);
  const location = useLocation();

  

  const mixPanelToken = getConfigValue('MIXPANEL_TOKEN');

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
    if (isAuthenticated) {
    finService.trackNavigation({ location });
    }
  }, [location]);

  useEffect(() => {
    if (isAuthenticated && !isEmpty(workspaceId)) {
      getUserChannelGroups({ sellerWorkspaceId: workspaceId });
      finService.init('orq3qg0n', {
        app_id: 'orq3qg0n',
        email: userData?.email,
        name: userData?.firstName + ' ' + userData?.lastName,
        user_id: userData?.id,
      });
       mixpanel
        .init(mixPanelToken, {
          debug: true,
          track_pageview: true,
          persistence: 'localStorage',
        })
        .then(() => {
          mixpanel.people.set({
            user_id: userData?.id,
            email: userData?.email,
            name: userData?.firstName + ' ' + userData?.lastName,
          });
        });
    }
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
