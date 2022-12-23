import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from '../routes';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route
          path={ROUTES.ORDER_SCREEN}
          element={<MobileNumberChangeScreen />}
        /> */}
      </Routes>
    </BrowserRouter>
  );
};
