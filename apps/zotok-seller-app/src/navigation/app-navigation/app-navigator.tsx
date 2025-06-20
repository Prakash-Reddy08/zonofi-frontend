import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SELLER_WEBAPP_ROUTES } from '@zonofi/zotok-app';
import {
  ActiveCustomersScreen,
  CustomerDetailsScreen,
  OrderDetailsScreen,
  OrderListScreen,
  UnauthorizedScreen,
} from '../../screens';

export const AppNavigator: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customers route */}
        <Route
          path={SELLER_WEBAPP_ROUTES.CUSTOMERS_LIST}
          element={<ActiveCustomersScreen />}
        />
        <Route
          path={SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}
          element={<CustomerDetailsScreen />}
        >
          <Route path=":customerId" element={<CustomerDetailsScreen />} />
        </Route>

        {/* Orders route */}
        <Route
          path={SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST}
          element={<OrderListScreen />}
        />
        <Route
          path={SELLER_WEBAPP_ROUTES.DRAFT_ORDERS_LIST}
          element={<OrderListScreen />}
        />
        <Route
          path={SELLER_WEBAPP_ROUTES.ORDER_DETAILS}
          element={<OrderDetailsScreen />}
        >
          <Route path=":orderId" element={<OrderDetailsScreen />} />
        </Route>

        {/* Unauthorized/No route */}
        <Route path={'*'} element={<UnauthorizedScreen />} />
      </Routes>
    </BrowserRouter>
  );
};
