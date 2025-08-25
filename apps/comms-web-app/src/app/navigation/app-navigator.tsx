import React from 'react';
import { Route, Routes } from 'react-router-dom';
import {
  ChannelsListScreen,
  ThreadsDashboard,
  ThreadsListScreen,
} from '../screens';
import { ALL_ROUTES } from '@zonofi/shared';
// import { Campaigns } from '@zonofi/communication-chats-stack';

export const AppNavigator = () => {
  return (
    <Routes>
      <Route
        path={ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path}
        element={<ChannelsListScreen />}
      />
      {/* <Route
        path={ALL_ROUTES.THREAD_BASE_ROUTE.path}
        element={<ThreadsListScreen />}
      /> */}
      <Route
        path={ALL_ROUTES.THREAD_BASE_ROUTE.path}
        element={<ThreadsDashboard />}
      />
      {/* <Route
        path={ALL_ROUTES.CAMPAIGNS_BASE_ROUTE.path}
        element={<Campaigns />}
      /> */}
    </Routes>
  );
};
