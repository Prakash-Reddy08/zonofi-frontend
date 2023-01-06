import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  EmptyOrderScreen,
  OrderDetailsScreen,
  OrderScreen,
  ProductsListScreen,
  PromotionsScreen,
} from '../../screens';
import { ROUTES } from '../routes';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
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
        <Route
          path={ROUTES.PROMOTIONS_SCREEN}
          element={<PromotionsScreen />}
        />
      </Routes>
    </BrowserRouter>
  );
};
