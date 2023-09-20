import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CustomersScreen } from '../screens';
import { SUPPORT_USER_ROUTES } from '@zonofi/shared';
import _ from 'lodash';

export const AppNavigator = () => {
  const location = useLocation();
  console.log(location, ' I am the location support');
  return (
    <Routes>
      <Route
        path={SUPPORT_USER_ROUTES.CUSTOMERS_LIST}
        element={<CustomersScreen />}
      />
    </Routes>
  );
};
