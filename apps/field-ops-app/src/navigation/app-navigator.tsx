import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import {
  LoadingScreen,
  NotificationToast,
  SELLER_WEBAPP_ROUTES,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  getWorkspaceId,
  getIsAuthenticated,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { LoginSignupScreen, UnauthorizedScreen } from '../screens';

const LOGIN_REDIRECT_PATHS = ['/', SELLER_WEBAPP_ROUTES.LOGIN] as const;
const defaultRedirectPath = SELLER_WEBAPP_ROUTES.CONVERSATION_LIST;

export const AppNavigator: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const workspace = useAppSelector(getWorkspaceId);

  const location = useLocation();

  const loginRedirect = (
    <Navigate
      to={SELLER_WEBAPP_ROUTES.LOGIN}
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
            {LOGIN_REDIRECT_PATHS.map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <Navigate
                    to={defaultRedirectPath}
                    replace
                    state={{
                      replace: true,
                      state: { refUrl: location.pathname + location.search },
                    }}
                  />
                }
              />
            ))}

            {/* Catch-all for authenticated users with workspace */}
            <Route path="*" element={<UnauthorizedScreen />} />
          </>
        )}

        {/* Loading state for authenticated users without workspace */}
        {isAuthenticated && isEmpty(workspace) && (
          <Route
            path={SELLER_WEBAPP_ROUTES.LOGIN}
            element={<LoadingScreen />}
          />
        )}

        {/* Unauthenticated routes */}
        {!isAuthenticated && (
          <>
            <Route
              path={SELLER_WEBAPP_ROUTES.LOGIN}
              element={<LoginSignupScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.ERROR_SCREEN}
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
