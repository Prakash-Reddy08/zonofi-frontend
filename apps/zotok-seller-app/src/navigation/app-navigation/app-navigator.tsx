import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SELLER_WEBAPP_ROUTES } from '@zonofi/zotok-app';
import { ActiveCustomersScreen, CustomerDetailsScreen } from '../../screens';

export const AppNavigator: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={SELLER_WEBAPP_ROUTES.ACTIVE_CUSTOMERS}
          element={<ActiveCustomersScreen />}
        />
        <Route
          path={SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}
          element={<CustomerDetailsScreen />}
        >
          {/* path params */}
          <Route path=":customerId" element={<CustomerDetailsScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
