import React, { useEffect } from 'react';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import { NavigationService } from '@zonofi/seller-utilities';
import moment from 'moment-timezone';
import {
  TrackEventType,
  dispatch,
  getIsAuthenticated,
  getIsSessionStarted,
  getLogInTracked,
  getUserData,
  getWorkspace,
  updateIsSessionStarted,
  updateLogInTracked,
  useAppSelector,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import Navigator from '../navigator/app-navigator';
import { OrdersCart } from '@zonofi/commerce-cart-stack';
import { PushNotificationPopUp } from '@zonofi/seller-design-system';

function Routes() {
  const workspaceData = useAppSelector(getWorkspace);
  const userId = useAppSelector(getUserData)?.id;

  const navigatorRef = React.useRef();

  useReduxDevToolsExtension(navigatorRef);

  useEffect(() => {
    NavigationService.setTopLevelNavigator(navigatorRef);
  }, []);

  useEffect(() => {
    if (workspaceData?.timeZone) {
      moment.tz.setDefault(workspaceData.timeZone);
    }
  }, [workspaceData?.id]);

  const [trackEventAPI] = useTrackEventMutation();

  useEffect(() => {
    const handleBeforeUnload = async (event) => {
      dispatch(updateIsSessionStarted(false));
      dispatch(updateLogInTracked(false));
      event.preventDefault();
      // Custom logic to handle the refresh
      // Display a confirmation message or perform necessary actions
      await trackEventAPI({ eventType: TrackEventType.SESSION_END });
      unmountActions();
    };
    window.addEventListener('pagehide', handleBeforeUnload);
    return () => {
      window.removeEventListener('pagehide', handleBeforeUnload);
    };
  }, []);

  const unmountActions = () => {
    trackEventAPI({ eventType: TrackEventType.SESSION_END });
  };

  const loginTracked = useAppSelector(getLogInTracked);
  const isSessionStarted = useAppSelector(getIsSessionStarted);
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  React.useEffect(() => {
    if (isAuthenticated && !loginTracked && !isSessionStarted) {
      trackEventAPI({ eventType: TrackEventType.SESSION_START });
      dispatch(updateIsSessionStarted(true));
    }
  }, [isAuthenticated, isSessionStarted, loginTracked]);

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || PubNub.generateUUID(),
    autoNetworkDetection: true, // enable for non-browser environment automatic reconnection
    restore: true, // enable catchup on missed messages
  });

  return (
    <PubNubProvider client={pubnub}>
      <Navigator />
      <OrdersCart />
      <PushNotificationPopUp />
    </PubNubProvider>
  );
}

export default Routes;
