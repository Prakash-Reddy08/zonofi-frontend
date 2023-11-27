import React, { Suspense, useEffect, useRef } from 'react';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import {
  NavigationService,
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';

import moment from 'moment-timezone';
import _ from 'lodash';
import {
  dispatch,
  getWorkspace,
  updateSearchActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

function Routes() {
  const workspaceData = useAppSelector(getWorkspace);
  const navigatorRef = React.useRef();
  const loggedInUserType = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();

  const AppNavigator = React.lazy(() => import('../navigator/app-navigator'));
  const AppNavigatorOld = React.lazy(
    () => import('../navigator/app-navigator-old')
  );

  useReduxDevToolsExtension(navigatorRef);

  const globalKeydownHandler = (event: KeyboardEvent) => {
    if (loggedInUserType === 'distributor') {
      if (event.altKey && event.key === 's') {
        dispatch(updateSearchActive(true));
      }
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', globalKeydownHandler);
    return () => {
      document.removeEventListener('keydown', globalKeydownHandler);
    };
  }, []);

  useEffect(() => {
    NavigationService.setTopLevelNavigator(navigatorRef);
  }, []);

  useEffect(() => {
    if (workspaceData?.timeZone) {
      moment.tz.setDefault(workspaceData.timeZone);
    }
  }, [workspaceData?.id]);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {connectedPOD.pod === 'pharmConnect' ? (
        <AppNavigator />
      ) : (
        <AppNavigatorOld />
      )}
    </Suspense>
  );
}

export default Routes;
