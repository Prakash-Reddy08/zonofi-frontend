import React, { Suspense, lazy, useEffect } from 'react';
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
  dispatch,
  updateAppType,
  APP_TYPE,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { useAppInitialization } from './app-initialization';

const UnauthorizedScreen = lazy(() =>
  import('@zonofi/seller-ops/unauthorized-screens/unauthorized-sreen').then(
    (m) => ({ default: m.UnauthorizedScreen })
  )
);

const LoginSignupScreen = lazy(() =>
  import('@zonofi/seller-ops/login-screen/login-screen').then((m) => ({
    default: m.LoginSignupScreen,
  }))
);

const FieldOpsUploadSummaryScreen = lazy(() =>
  import('@zonofi/seller-ops/upload-summary/upload-summary').then((m) => ({
    default: m.FieldOpsUploadSummaryScreen,
  }))
);

const FieldOpsCustomerListScreen = lazy(() =>
  import(
    '@zonofi/seller-ops/customer-screens/field-ops-customer-list/field-ops-customers-list'
  ).then((m) => ({ default: m.FieldOpsCustomerListScreen }))
);

const FiledOpsDaybookScreen = lazy(() =>
  import('@zonofi/seller-ops/daybook-screens/daybook-screen').then((m) => ({
    default: m.DaybookScreen,
  }))
);

const FieldOpsCustomerProfileScreen = lazy(() =>
  import(
    '@zonofi/seller-ops/customer-profile-screen/customer-profile-screen'
  ).then((m) => ({
    default: m.CustomerProfileScreen,
  }))
);

const DAYBOOK_ROUTES = [
  FIELD_OPS_ROUTES.ORDERS_LIST,
  FIELD_OPS_ROUTES.INVOICES_LIST,
  FIELD_OPS_ROUTES.PAYMENT,
  FIELD_OPS_ROUTES.DISPATCH_NOTES,
  FIELD_OPS_ROUTES.CHECKINS,
] as const;

export const AppNavigator: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const workspace = useAppSelector(getWorkspaceId);

  const location = useLocation();

  const { isLoading } = useAppInitialization();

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

  useEffect(() => {
    dispatch(updateAppType(APP_TYPE.FIELDS_OPS));
  }, []);

  return (
    <Suspense fallback={<LoadingScreen />}>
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
                  to={FIELD_OPS_ROUTES.UPLOAD}
                  replace
                  state={{
                    replace: true,
                    state: { refUrl: location.pathname + location.search },
                  }}
                />
              }
            />
            <Route
              key={FIELD_OPS_ROUTES.HOME}
              path={FIELD_OPS_ROUTES.HOME}
              element={
                <Navigate
                  to={FIELD_OPS_ROUTES.UPLOAD}
                  replace
                  state={{
                    replace: true,
                    state: { refUrl: location.pathname + location.search },
                  }}
                />
              }
            />

            <Route
              path={FIELD_OPS_ROUTES.UPLOAD}
              element={<FieldOpsUploadSummaryScreen />}
            />
            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_LIST}
              element={<FieldOpsCustomerListScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_PROFILE}
              element={<FieldOpsCustomerProfileScreen />}
            />

            {DAYBOOK_ROUTES.map((route) => (
              <Route path={route} element={<FiledOpsDaybookScreen />} />
            ))}

            <Route
              path={FIELD_OPS_ROUTES.DAYBOOK}
              element={
                <Navigate
                  to={FIELD_OPS_ROUTES.ORDERS_LIST}
                  replace
                  state={{
                    replace: true,
                    state: { refUrl: location.pathname + location.search },
                  }}
                />
              }
            />

            {/* Catch-all for authenticated users with workspace */}
            <Route path="*" element={<UnauthorizedScreen />} />
          </>
        )}

        {/* Unauthenticated routes */}
        {!isAuthenticated && (
          <>
            <Route
              path={FIELD_OPS_ROUTES.LOGIN}
              element={<LoginSignupScreen />}
            />
            <Route path="*" element={loginRedirect} />
          </>
        )}

        <Route
          path={FIELD_OPS_ROUTES.ERROR_SCREEN}
          element={<UnauthorizedScreen />}
        />
      </Routes>

      <NotificationToast />
    </Suspense>
  );
};
