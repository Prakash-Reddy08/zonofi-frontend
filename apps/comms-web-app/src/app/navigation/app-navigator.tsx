import React from 'react';
import { Route, Routes, useRoutes } from 'react-router-dom';
import { ThreadsListScreen } from '../screens';
import { ALL_ROUTES } from '@zonofi/shared';

export const AppNavigator: React.FC = () => {
  return (
    <Routes>
      <Route
        path={ALL_ROUTES.THREAD_BASE_ROUTE.path}
        element={<ThreadsListScreen />}
      />
      <Route
        path={ALL_ROUTES.THREAD_GROUPS_ROUTE.path}
        element={<ThreadsListScreen />}
      />
    </Routes>
  );
};
