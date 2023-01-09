import { getIsAuthenticated, getPrincipalWorkspaceDetails, useAppSelector } from '@zonofi/seller-rtk-store';
import React from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import {
  AuthScreen,
  EmptyOrderScreen,
  OrderDetailsScreen,
  OrderScreen,
  ProductsListScreen,
} from '../../screens';
import { ROUTES } from '../routes';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'auth'} element={<AuthScreen />} />
        <Route element={<RequireAuth />}>
          <Route path={'*'} element={<OrderScreen />} />

          <Route path={ROUTES.ORDER_LIST} element={<OrderScreen />} />
          <Route
            path={ROUTES.ORDER_DETAILS_SCREEN}
            element={<OrderDetailsScreen />}
          />
          <Route
            path={ROUTES.EMPTY_ORDERS_SCREEN}
            element={<EmptyOrderScreen />}
          />
          <Route
            path={ROUTES.PRODUCTS_LIST_SCREEN}
            element={<ProductsListScreen />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};
const RequireAuth = () => {
  const location = useLocation();
  return <Navigate to={ROUTES.AUTHENTICATE} state={{ from: location }} />;

};
