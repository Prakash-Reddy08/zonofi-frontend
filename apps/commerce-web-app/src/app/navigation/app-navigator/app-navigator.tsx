import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { OrderDetailsScreen, OrderScreen } from '../../screens';
import { ROUTES } from '../routes';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'*'} element={<OrderScreen />} />
        <Route path={ROUTES.ORDER_SCREEN} element={<OrderScreen />} />
        <Route
          path={ROUTES.ORDER_DETAILS_SCREEN}
          element={<OrderDetailsScreen />}
        />
      </Routes>
    </BrowserRouter>
  );
};
