import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { SupportCustomersScreen } from '../screens';
// import { SUPPORT_USER_ROUTES } from '@zonofi/shared';

export const AppNavigator = () => {
  return (
    <Routes>
      <Route
        path={'/support/customers'}
        element={<SupportCustomersScreen />}
      />
    </Routes>
  );
};
