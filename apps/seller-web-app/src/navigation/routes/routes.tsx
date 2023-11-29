import React, { Suspense, useEffect, useRef } from 'react';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import {
  NavigationService,
  useGetConnectedPOD,
} from '@zonofi/seller-utilities';

import moment from 'moment-timezone';
import _ from 'lodash';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';

function Routes() {
  const workspaceData = useAppSelector(getWorkspace);
  const navigatorRef = React.useRef();
  const connectedPOD = useGetConnectedPOD();

  const AppNavigator = React.lazy(() => import('../navigator/app-navigator'));
  const AppNavigatorOld = React.lazy(
    () => import('../navigator/app-navigator-old')
  );

  useReduxDevToolsExtension(navigatorRef);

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
