import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ActiveCustomersScreen } from '../../screens';
import { SELLER_WEBAPP_ROUTES } from '@zonofi/zotok-app';

export const AppNavigator: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={SELLER_WEBAPP_ROUTES.ACTIVE_CUSTOMERS}
          element={<ActiveCustomersScreen />}
        />
      </Routes>
    </BrowserRouter>
  );
};
