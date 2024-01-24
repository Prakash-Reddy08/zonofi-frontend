import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { ChannelsListScreen, ThreadsListScreen } from '../screens';
import { ALL_ROUTES } from '@zonofi/shared';

export const AppNavigator = () => {
  return (
    <Routes>
      <Route
        path={ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path}
        element={<ChannelsListScreen />}
      />
      <Route
        path={ALL_ROUTES.THREAD_BASE_ROUTE.path}
        element={<ThreadsListScreen />}
      />
    </Routes>
  );
};
