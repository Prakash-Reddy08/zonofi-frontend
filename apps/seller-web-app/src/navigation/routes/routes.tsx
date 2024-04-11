import React, { Suspense, useEffect } from 'react';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import { NavigationService } from '@zonofi/seller-utilities';
import moment from 'moment-timezone';
import {
  TrackEventType,
  dispatch,
  getIsSessionStarted,
  getLogInTracked,
  getWorkspace,
  updateIsSessionStarted,
  updateLogInTracked,
  useAppSelector,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';

function Routes() {
  const workspaceData = useAppSelector(getWorkspace);
  const navigatorRef = React.useRef();
  const Navigator = React.lazy(() => import('../navigator/app-navigator'));

  useReduxDevToolsExtension(navigatorRef);

  useEffect(() => {
    NavigationService.setTopLevelNavigator(navigatorRef);
  }, []);

  useEffect(() => {
    if (workspaceData?.timeZone) {
      moment.tz.setDefault(workspaceData.timeZone);
    }
  }, [workspaceData?.id]);

  const [trackEventAPI, trackEventAPIResponse] = useTrackEventMutation();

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

  React.useEffect(() => {
    if (!loginTracked && !isSessionStarted) {
      trackEventAPI({ eventType: TrackEventType.SESSION_START });
      dispatch(updateIsSessionStarted(true));
    }
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Navigator />
    </Suspense>
  );
}

export default Routes;
