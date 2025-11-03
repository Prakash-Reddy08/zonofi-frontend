import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import {
  FIELD_OPS_ROUTES,
  LoadingScreen,
  NotificationToast,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  getWorkspaceId,
  getIsAuthenticated,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { LoginSignupScreen, UnauthorizedScreen } from '../screens';
import { FieldOpsHomeScreen } from '../screens/home/home';

export const AppNavigator: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const workspace = useAppSelector(getWorkspaceId);

  const location = useLocation();

  const loginRedirect = (
    <Navigate
      to={FIELD_OPS_ROUTES.LOGIN}
      replace
      state={{
        replace: true,
        state: { refUrl: location.pathname + location.search },
      }}
    />
  );

  return (
    <>
      <Routes>
        {/* Authenticated routes with workspace */}
        {!isEmpty(workspace) && isAuthenticated && (
          <>
            {/* Root and login redirects */}
            <Route
              key={FIELD_OPS_ROUTES.LOGIN}
              path={FIELD_OPS_ROUTES.LOGIN}
              element={
                <Navigate
                  to={FIELD_OPS_ROUTES.HOME}
                  replace
                  state={{
                    replace: true,
                    state: { refUrl: location.pathname + location.search },
                  }}
                />
              }
            />

            <Route
              path={FIELD_OPS_ROUTES.HOME}
              element={<FieldOpsHomeScreen />}
            />

            {/* Catch-all for authenticated users with workspace */}
            <Route path="*" element={<UnauthorizedScreen />} />
          </>
        )}

        {/* Loading state for authenticated users without workspace */}
        {isAuthenticated && isEmpty(workspace) && (
          <Route path={FIELD_OPS_ROUTES.LOGIN} element={<LoadingScreen />} />
        )}

        {/* Unauthenticated routes */}
        {!isAuthenticated && (
          <>
            <Route
              path={FIELD_OPS_ROUTES.LOGIN}
              element={<LoginSignupScreen />}
            />
            <Route
              path={FIELD_OPS_ROUTES.ERROR_SCREEN}
              element={<UnauthorizedScreen />}
            />
            <Route path="/" element={loginRedirect} />
            <Route path="*" element={loginRedirect} />
          </>
        )}
      </Routes>

      <NotificationToast />
    </>
  );
};
