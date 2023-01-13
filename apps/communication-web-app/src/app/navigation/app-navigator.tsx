import React from 'react';
import { Text, View } from 'react-native';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ChannelsScreen, LoadingScreen } from '../screens';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/admin/communication'} element={<LoadingScreen />} />
        <Route
          path={'/admin/communication/channels'}
          element={<ChannelsScreen />}
        />
        <Route
          path={'/commapp/sample'}
          element={
            <View>
              <Text>SAMPLE SCREEN</Text>
            </View>
          }
        />
        <Route path={'/loading/:token'} element={<LoadingScreen />} />
      </Routes>
    </BrowserRouter>
  );
};
