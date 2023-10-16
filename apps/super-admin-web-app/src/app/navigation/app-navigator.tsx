import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { SUPER_ADMIN_ROUTES } from '@zonofi/shared';
import { RolesScreen } from '../screens';

export const AppNavigator = () => {
  return (
    <Routes>
      <Route path={SUPER_ADMIN_ROUTES.ROLES_LIST} element={<RolesScreen />} />
    </Routes>
  );
};
