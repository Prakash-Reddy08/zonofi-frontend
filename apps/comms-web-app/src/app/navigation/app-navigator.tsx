import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { ChannelsListScreen } from '../screens';
import { ALL_ROUTES } from '@zonofi/shared';

export const AppNavigator = () => {
  return (
    <Routes>
      <Route
        path={ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path}
        element={<ChannelsListScreen />}
      />
    </Routes>
  );
};
