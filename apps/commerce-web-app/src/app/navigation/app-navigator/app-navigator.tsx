import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { OrderScreen } from '../../screens';
import { ROUTES } from '../routes';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'*'} element={<OrderScreen />} />
        <Route path={ROUTES.ORDER_SCREEN} element={<OrderScreen />} />
      </Routes>
    </BrowserRouter>
  );
};
