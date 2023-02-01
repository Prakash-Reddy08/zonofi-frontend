import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  CreateSchemesScreen,
  EmptyOrderScreen,
  LoadingScreen,
  OrderScreen,
  ProductsListScreen,
  SchemesScreen,
  LedgerScreen,
  ProductsScreen,
} from '../../screens';
import OrderDetailsScreen from '../../screens/order-stack/order-details-screen/OrderDetailsScreen';
import { ROUTES } from '../routes';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'*'} element={<LoadingScreen />} />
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
        <Route path={ROUTES.SCHEMES_SCREEN} element={<SchemesScreen />} />
        <Route
          path={ROUTES.CREATE_SCHEMES_SCREEN}
          element={<CreateSchemesScreen />}
        />
        <Route path={ROUTES.LEDGER_SCREEN} element={<LedgerScreen />} />
        <Route path={ROUTES.PRODUCTS_SCREEN} element={<ProductsScreen />} />
      </Routes>
    </BrowserRouter>
  );
};
