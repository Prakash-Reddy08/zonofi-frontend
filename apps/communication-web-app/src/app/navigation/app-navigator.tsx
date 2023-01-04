import React from 'react';
import { Text, View } from 'react-native';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ChannelsScreen, LoadingScreen } from '../screens';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={'*'}
          element={
            <View>
              <Text>Haello</Text>
            </View>
          }
        />
        <Route path={'/channels'} element={<ChannelsScreen />} />
        <Route path={'/loading/:token'} element={<LoadingScreen />} />
      </Routes>
    </BrowserRouter>
  );
};
