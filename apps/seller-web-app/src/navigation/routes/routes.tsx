import React, { useEffect, useRef } from 'react';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import {
  NavigationService,
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';

import moment from 'moment-timezone';
import _ from 'lodash';
import {
  getActiveKeyboardHandler,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import AppNavigator from '../navigator/app-navigator';
import AppNavigatorOld from '../navigator/app-navigator-old';

function Routes() {
  const workspaceData = useAppSelector(getWorkspace);
  const navigatorRef = React.useRef();
  const loggedInUserType = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();
  

  useReduxDevToolsExtension(navigatorRef);

  const activeHandler = useAppSelector(getActiveKeyboardHandler);
  const activeHandlerRef = useRef(activeHandler); // Create a ref to hold the latest value
  activeHandlerRef.current = activeHandler; // Update the ref with the latest value

  const customKeydownHandler = (event: KeyboardEvent) => {
    if (activeHandlerRef.current) {
      activeHandlerRef.current(event);
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', customKeydownHandler);
    return () => {
      document.removeEventListener('keydown', customKeydownHandler);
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

  console.log(loggedInUserType, 'I am the logged in user type');

  return connectedPOD.pod === 'pharmConnect' ? <AppNavigator /> : <AppNavigatorOld />;
}

export default Routes;
