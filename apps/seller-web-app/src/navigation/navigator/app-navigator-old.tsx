import React, { useEffect } from 'react';
import {
  Route,
  Routes,
  Navigate,
  useLocation,
  matchRoutes,
  Outlet,
  useNavigate,
} from 'react-router-dom';
import {
  CommerceWebApp,
  CommunicationWebAppScreen,
  OrdersAppWebView,
  ChequeBookPartyListLayout,
  ClaimsAppWebView,
  LoginLayout,
  SalesInvoicesLayout,
  ClaimsDetailsAppWebView,
} from '../../screens';

import {
  dispatch,
  getIsAuthenticated,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getToken,
  getUserRoles,
  updatePrincipalWorkspaceDetails,
  updateSelectedPrincipal,
  useAppSelector,
  userApi,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  getZonoMoneyRoute,
  CUSTOMER_COMMERCE_APP_ROUTES,
  COMMUNICATION_WEB_APP_ROUTES,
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

const AppNavigator: React.FC = () => {
  const loggedInUserType = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();
  const location = useLocation();
  const navigate = useNavigate();
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  const shouldCommerceAppBeRendered = determineShouldCommerceAppBeRendered(
    loggedInUserType,
    location
  );

  if (shouldCommerceAppBeRendered) {
    if (loggedInUserType === 'distributor') {
      const url = location.pathname;
      const urlParts = url.split('/');
      const principalIndex = urlParts.indexOf('principal');

      if (principalIndex !== -1 && principalIndex < urlParts.length - 1) {
        const name = urlParts[principalIndex + 1];
        const foundPrincipal = linkedWorkSpaces?.find((item) => {
          return item?.spaceName === name;
        });
        console.log('foundPrincipal: ', foundPrincipal);
        if (foundPrincipal) {
          if (
            selectedPrincipalAccount.spaceName === '' ||
            selectedPrincipalAccount.spaceName !== foundPrincipal?.spaceName
          ) {
            dispatch(
              updateSelectedPrincipal({
                customerName: foundPrincipal.spaceName,
                id: foundPrincipal.id,
                inviteId: foundPrincipal.inviteId,
                principalWorkspaceId: foundPrincipal.principalWorkspaceId,
                spaceName: foundPrincipal.spaceName,
                workspaceId: foundPrincipal.clientWorkspaceId,
                referenceNumber: 0,
              })
            );
            dispatch(
              updatePrincipalWorkspaceDetails({
                sellerId: foundPrincipal.principalWorkspaceId,
                customerId: foundPrincipal.clientWorkspaceId,
                type: '',
                inviteId: foundPrincipal.inviteId,
                id: foundPrincipal.id,
                isCfa: false,
                spaceName: foundPrincipal.spaceName,
              })
            );
          }
        }
      }
    }
  }

  const shouldHeaderBeRendered = determineShouldHeaderBeRendered(
    location,
    loggedInUserType
  );
  const token = useAppSelector(getToken);
  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);

  const shouldSettingsHeaderBeRendered =
    determineShouldSettingsHeaderBeRendered(location, loggedInUserType);

  useUpdateNavigateMethodsInStore();
  const userRoles = useAppSelector(getUserRoles);

  useEffect(() => {
    console.log(token, 'token is updating');
    if (token && !_.isEmpty(token)) {
      console.log(token, 'token is dispatching');

      dispatch(
        userApi.endpoints.getUserPermissions.initiate({
          roleSlugs: userRoles || [],
        })
      );
      // dispatch(getUserPermissions({ roleSlugs: userRoles || [] }));
    }
  }, [token, userRoles]);

  if (
    !isAuthenticated &&
    !onboardingRoutes.map(({ value }) => value).includes(location.pathname)
  ) {
    return (
      <Navigate
        to={ALL_ROUTES.LOGIN.path}
        replace
        state={{ refUrl: location.pathname + location.search }}
      />
    );
  }

  return (
    <>
      <FavIcon />
      {shouldCommerceAppBeRendered ? (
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
        <BaseLayout header={false} component={<CommunicationWebAppScreen />} />
      ) : (
        <Routes>
          {connectedPOD.pod === 'pharmConnect' ? (
            onboardingRoutes.map((route) => (
              <Route
                key={route.value}
                path={route.value}
                element={<route.element />}
              />
            ))
          ) : (
            <Route path={'/login'} element={<LoginLayout />} />
          )}
          {/* <Route element={<RequireAuth />}> */}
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
                <BaseLayout
                  header={false}
                  salesHeader={true}
                  component={<route.element />}
                />
              }
            />
          ))}

          {/* ZONO APP CASES */}
          <Route
            path={ALL_ROUTES.CLAIMS_LIST.path}
            element={
              <BaseLayout header={true} component={<ClaimsAppWebView />} />
            }
          />

          <Route
            path={
              ALL_ROUTES.COMMERCE_BASE_ROUTE.path + ALL_ROUTES.CHEQUE_BOOK.path
            }
            element={
              <BaseLayout
                header={true}
                component={<ChequeBookPartyListLayout />}
              />
            }
          />
          <Route
            path={ALL_ROUTES.ORDER_LIST.path}
            element={
              <BaseLayout header={true} component={<OrdersAppWebView />} />
            }
          />
          <Route
            path={ALL_ROUTES.INVOICE_LIST.path}
            element={
              <BaseLayout header={true} component={<SalesInvoicesLayout />} />
            }
          />
          <Route
            path={ALL_ROUTES.INVOICE_LIST_COMMERCE.path}
            element={
              <BaseLayout header={true} component={<SalesInvoicesLayout />} />
            }
          />
          <Route
            path={ALL_ROUTES.CLAIM_DETAILS_SCREEN.path}
            element={
              <BaseLayout
                header={false}
                component={<ClaimsDetailsAppWebView />}
              />
            }
          />
          <Route
            path={COMMUNICATION_WEB_APP_ROUTES.ORDER_DETAILS_SCREEN}
            element={
              <BaseLayout
                header={false}
                component={<CommunicationWebAppScreen />}
              />
            }
          />
          {/* <Route
            path={ALL_ROUTES.INVOICES_LIST_CFA}
            element={
              <BaseLayout header={false} component={<SalesInvoicesLayout />} />
            }
          /> */}
          {/* </Route> */}
        </Routes>
      )}
      <OrdersCart />
    </>
  );
};

const RequireAuth = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to={'/login'}
        replace
        state={{ refUrl: location?.state?.from?.pathname }}
      />
    );
  }

  return <Outlet />;
};

function determineShouldCommerceAppBeRendered(loggedInUserType, location) {
  const allRoutes =
    loggedInUserType === 'cfa'
      ? Object.values(CFA_COMMERCE_APP_ROUTES).map((item) => ({
          path: item,
        }))
      : loggedInUserType === 'principal'
      ? Object.values({
          ...PRINCIPAL_COMMERCE_APP_ROUTES,
          ...CFA_COMMERCE_APP_ROUTES,
        }).map((item) => ({
          path: item,
        }))
      : Object.values(CUSTOMER_COMMERCE_APP_ROUTES).map((item) => ({
          path: item.path,
        }));

  const matches = matchRoutes(allRoutes, location.pathname);
  console.log(matches);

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
      [
        'orders',
        'ledgers',
        'schemes',
        'products',
        'returns',
        'invoices',
      ].includes(location.pathname.split('/').slice(-1)[0])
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
