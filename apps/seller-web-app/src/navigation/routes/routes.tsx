import React, { Suspense, useEffect } from 'react';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import { NavigationService } from '@zonofi/seller-utilities';
import moment from 'moment-timezone';
import {
  TrackEventType,
  dispatch,
  getWorkspace,
  updateIsSessionStarted,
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

  React.useEffect(() => {
    return () => {
      trackEventAPI({ eventType: TrackEventType.SESSION_END });
      dispatch(updateIsSessionStarted(false));
    };
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Navigator />
    </Suspense>
  );
}

export default Routes;
