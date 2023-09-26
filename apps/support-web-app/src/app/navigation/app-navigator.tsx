import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CustomersScreen } from '../screens';
import { SUPPORT_USER_ROUTES } from '@zonofi/shared';

export const AppNavigator = () => {
  return (
    <Routes>
      <Route
        path={SUPPORT_USER_ROUTES.CUSTOMERS_LIST}
        element={<CustomersScreen />}
      />
    </Routes>
  );
};
