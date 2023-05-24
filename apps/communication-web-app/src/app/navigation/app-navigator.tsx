import { COMMUNICATION_WEB_APP_ROUTES } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  ChannelDetailsScreen,
  ChannelsScreen,
  LoadingScreen,
  ClaimDetailsScreen,
  OrderDetailsScreen,
} from '../screens';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={`${COMMUNICATION_WEB_APP_ROUTES.BASE_PATH}`}
          element={<LoadingScreen />}
        />
        <Route
          path={`${COMMUNICATION_WEB_APP_ROUTES.CONVERSATION_SCREEN}`}
          element={<ChannelsScreen />}
        />
        <Route
          path={`${COMMUNICATION_WEB_APP_ROUTES.CHANNELS_DETAILS_SCREEN}`}
          element={<ChannelsScreen />}
        />
        <Route
          path={`${COMMUNICATION_WEB_APP_ROUTES.THREAD_DETAILS_SCREEN}`}
          element={<ChannelsScreen />}
        />
        <Route
          path={`${COMMUNICATION_WEB_APP_ROUTES.THREADS_SCREEN}`}
          element={<ChannelsScreen />}
        />
        <Route
          path={`${COMMUNICATION_WEB_APP_ROUTES.CLAIM_DETAILS_SCREEN}`}
          element={<ClaimDetailsScreen />}
        />
        <Route
          path={`${COMMUNICATION_WEB_APP_ROUTES.ORDER_DETAILS_SCREEN}`}
          element={<OrderDetailsScreen />}
        />
      </Routes>
    </BrowserRouter>
  );
};
