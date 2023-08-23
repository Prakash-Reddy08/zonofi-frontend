/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react';
import {
  Route,
  Routes,
  Navigate,
  useLocation,
  matchRoutes,
  Outlet,
} from 'react-router-dom';
import {
  CommerceWebApp,
  CommunicationWebAppScreen,
  OrdersAppWebView,
  ChequeBookPartyListLayout,
  ClaimsAppWebView,
  LoginLayout,
} from '../../screens';
import { getIsAuthenticated, getUserPermissions, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  getZonoMoneyRoute,
} from '@zonofi/shared';
import BaseLayout from './baseLayout';

import { OrdersCart } from '@zonofi/commerce-masters-stack';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import { useUpdateNavigateMethodsInStore } from './update-navigate-methods-in-store';
import { HEADER_TRUE_PATHS } from './header-true-paths';
import { FavIcon } from '../../favIcon';
import onboardingRoutes from './routes-split/onboardingRoutes';
import settingsRoutes from './routes-split/settingsRoutes';
import miscSellerAppRoutes from './routes-split/miscSellerAppRoutes';
import zonoMoneyRoutes from './routes-split/zonoMoneyRoutes';
import dummyProtectedRouteData from './dummy-protected-route-data';

const AppNavigator: React.FC = () => {
  const loggedInUserType = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();
  const location = useLocation();
  const shouldCommerceAppBeRendered = determineShouldCommerceAppBeRendered(
    loggedInUserType,
    location
  );
  const userPermissions = useAppSelector(getUserPermissions);


  const shouldHeaderBeRendered = determineShouldHeaderBeRendered(
    location,
    loggedInUserType
  );

  const PermissionWrapper = ({ children, permissions }) => {

    const hasPermission = permissions.some(item => userPermissions.includes(item))
    if (!hasPermission) {
      return <Navigate to={'/admin/home'} />;
    }

    return children;
  };



  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);

  const shouldSettingsHeaderBeRendered =
    determineShouldSettingsHeaderBeRendered(location, loggedInUserType);

  useUpdateNavigateMethodsInStore();

  const isPharma = useGetConnectedPOD() === 'pharmConnect';

  return (
    <>
      <FavIcon connectedPOD={connectedPOD} />
      {shouldCommerceAppBeRendered ? (
        /// CASE FOR RENDERING COMMERCE APP FOR PRINCIPAL AND CFA
        /// ADD THE RELVANT ROUTE IN CFA_COMMERCE_APP_ROUTES OR PRINCIPAL_COMMERCE_APP_ROUTES
        <BaseLayout
          header={shouldHeaderBeRendered && !shouldSettingsHeaderBeRendered}
          settingsHeader={shouldSettingsHeaderBeRendered}
          configSettingsHeader={[
            PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS,
            PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_GROUP_SETTINGS,
            PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_CONFIGURATION_SETTINGS,
            PRINCIPAL_COMMERCE_APP_ROUTES.WORKSPACE_SETTINGS,
          ].includes(location.pathname)}

          component={<CommerceWebApp />}
        />
      ) : shouldCommunicationAppBeRendered ? (
        /// ALL COMMUNICATION APP ROUTES ARE RENDERED HERE
        <BaseLayout header={false} component={<CommunicationWebAppScreen />} />
      ) : (
        <Routes>
          {onboardingRoutes.map((route) =>
            isPharma ? (
              <Route
                key={route.value}
                path={route.value}

                element={<PermissionWrapper children={<route.element />} permissions={[]} />}
              />
            ) : (
              <Route path={'/login'} element={<LoginLayout />} />
            )
          )}
          <Route element={<RequireAuth />}>
            {settingsRoutes.map((route) => (
              <Route
                key={route.value}
                path={route.value}
                element={<BaseLayout component={<route.element />} />}
              />
            ))}
            {miscSellerAppRoutes.map((route) => (
              <Route
                key={route.value}
                path={route.value}
                element={<BaseLayout component={<route.element />} />}
              />
            ))}
            {zonoMoneyRoutes.map((route) => (
              <Route
                key={route.value[0]}
                path={getZonoMoneyRoute(route.value[0], route.value[1])}
                element={
                  <BaseLayout header={false} component={<route.element />} />
                }
              />
            ))}

            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE.path + '/*'}
              element={
                <BaseLayout
                  header={shouldHeaderBeRendered}
                  component={<PermissionWrapper children={<CommerceWebApp />} permissions={[]} />}
                />
              }
            />

            {/* ZONO APP CASES */}
            <Route
              path={
                ALL_ROUTES.COMMERCE_BASE_ROUTE.path +
                ALL_ROUTES.CLAIMS_LIST.path
              }
              element={
                <BaseLayout header={true} component={<ClaimsAppWebView />} />
              }
            />
            <Route
              path={
                ALL_ROUTES.COMMERCE_BASE_ROUTE.path +
                ALL_ROUTES.CHEQUE_BOOK.path
              }
              element={
                <BaseLayout
                  header={true}
                  component={<ChequeBookPartyListLayout />}
                />
              }
            />
            <Route
              path={
                ALL_ROUTES.COMMERCE_BASE_ROUTE.path + ALL_ROUTES.ORDER_LIST.path
              }
              element={
                <BaseLayout header={true} component={<OrdersAppWebView />} />
              }
            />
          </Route>
        </Routes>
      )}
      <OrdersCart />
    </>
  );
};

const RequireAuth = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const location = useLocation();
  const isAuthorizedVariable = dummyProtectedRouteData[location.pathname];

  const authorizationData = { selectPrincialView: true };
  let isAuthorized = true;
  if (isAuthorizedVariable) {
    isAuthorized = authorizationData[isAuthorizedVariable];
  }

  if (!isAuthenticated) {
    return <Navigate to={'/login'} replace state={{ from: location }} />;
  }

  if (!isAuthorized) {
    return <Navigate to={'/admin/home'} />;
  }

  return <Outlet />;
};

// Helper function to determine if the CommerceApp should be rendered
function determineShouldCommerceAppBeRendered(loggedInUserType, location) {
  const allRoutes =
    loggedInUserType === 'cfa'
      ? Object.values(CFA_COMMERCE_APP_ROUTES).map((item) => ({
        path: item,
      }))
      : loggedInUserType === 'principal'
        ? Object.values(PRINCIPAL_COMMERCE_APP_ROUTES).map((item) => ({
          path: item,
        }))
        : [];
  // : Object.values(CUSTOMER_COMMERCE_APP_ROUTES).map((item) => ({
  //     path: item,
  //   }));

  const matches = matchRoutes(allRoutes, location);

  return !_.isEmpty(matches);
}

function determineShouldHeaderBeRendered(location, loggedInUserType) {
  let matching = false;

  // FOR CFA AND PRINCIPAL CASE

  const allRoutes = HEADER_TRUE_PATHS.map((item) => ({
    path: item,
  }));

  const matches = matchRoutes(allRoutes, location);

  if (!_.isEmpty(matches)) {
    matching = true;
  }
  // FOR DT CASE
  if (loggedInUserType === 'distributor') {
    if (
      ['orders', 'ledgers', 'schemes', 'products', 'returns'].includes(
        location.pathname.split('/').slice(-1)[0]
      )
    ) {
      matching = true;
    }
  }

  return matching;
}

function determineShouldCommunicationAppBeRendered(location, loggedInUserType) {
  let matching = false;

  if (location.pathname.split('/').includes('communication')) {
    matching = true;
  }

  return matching;
}

function determineShouldSettingsHeaderBeRendered(location, loggedInUserType) {
  let matching = false;
  if (location.pathname.split('/').includes('settings')) {
    matching = true;
  }
  return matching;
}

export default AppNavigator;
