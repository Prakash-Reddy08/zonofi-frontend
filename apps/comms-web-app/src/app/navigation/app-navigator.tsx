import React from 'react';
import { useRoutes } from 'react-router-dom';
import { ThreadsListScreen } from '../screens';
import { ALL_ROUTES } from '@zonofi/shared';

export const AppNavigator: React.FC = () => {
  return useRoutes([
    { path: ALL_ROUTES.THREAD_BASE_ROUTE.path, element: <ThreadsListScreen /> },
    {
      path: ALL_ROUTES.THREAD_GROUPS_ROUTE.path,
      element: <ThreadsListScreen />,
    },
  ]);
};
