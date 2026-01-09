import React, { lazy, useEffect } from 'react';
import {
  Route,
  Routes,
  Navigate,
  useLocation,
  useNavigate,
  Location,
  useSearchParams,
} from 'react-router-dom';
import {
  dispatch,
  getIsAuthenticated,
  getIsLoggedInOnBehalf,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getUserPermissions,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetWorkspaceQuery,
  useLazyGetUserPermissionsQuery,
  authenticate,
  onAuthSuccess,
  getToken,
  finService,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, SUPPORT_USER_ROUTES, USERS_LIST } from '@zonofi/shared';
import { OrdersCart } from '@zonofi/commerce-cart-stack';
import _ from 'lodash';
import { useUpdateNavigateMethodsInStore } from './utils/update-navigate-methods-in-store';
import onboardingRoutes from './routes-split/onboardingRoutes';
import settingsRoutes from './routes-split/settingsRoutes';
import miscSellerAppRoutes from './routes-split/miscSellerAppRoutes';
import nonDistrubutorRoutes from './routes-split/nonDistributorRoutes';
import noAuthRoutes from './routes-split/no-auth-routes';
import { PushNotificationPopUp } from '@zonofi/seller-design-system';
import { usePubnubListener } from '@zonofi/chats-common';
import { useApplySiftFromReduxStore } from './utils/apply-sift-from-redux-store';
import { useHandleLastVisitTime } from '@zonofi/chats-web';
import { Layout } from '../layout';
import { getConfigValue } from '@zonofi/common';
import { CommsWebApp } from '../../remotes/comms';
import { CommerceWebApp } from '../../remotes/commerce';
import { SupportWebApp } from '../../remotes/support';
import { SuperAdminWebApp } from '../../remotes/super-admin';
import { TurnoverSchemesWebApp } from '../../remotes/turnover-schemes';
import {
  determineShouldCommerceAppBeRendered,
  determineShouldCommunicationAppBeRendered,
  determineShouldSuperAdminAppBeRendered,
  determineShouldSupportAppBeRendered,
  determineShouldTurnoverSchemesAppBeRendered,
  isPathOnboarding,
  isPathNoAuth,
} from './utils/determine-app-render';

const PageNotFoundLayout = lazy(() =>
  import('../../screens/PageNotFound/page-not-found').then(
    ({ PageNotFoundLayout }) => ({
      default: PageNotFoundLayout,
    })
  )
);

const AppNavigator: React.FC = () => {
  const loggedInUserType = useGetLoggedInUserType();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const encodedData = searchParams.get('data');
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const token = useAppSelector(getToken);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const userPermissions = useAppSelector(getUserPermissions);
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);
  const [fetchWorkspacesReq, fetchWorkspacesRes] = useLazyGetWorkspaceQuery();
  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();
  const signupUrl = getConfigValue('SIGNUP_URL');

  useUpdateNavigateMethodsInStore();
  usePubnubListener();
  useHandleLastVisitTime();
  useApplySiftFromReduxStore(location, navigate);

  const permissions = (permissions: string[], element: React.FC) => {
    const hasPermission =
      (userPermissions &&
        permissions?.some((item) => userPermissions.includes(item))) ||
      _.isEmpty(permissions);

    return permissionWrapper(hasPermission, element, location);
  };

  const shouldTurnoverSchemesAppBeRendered =
    determineShouldTurnoverSchemesAppBeRendered(loggedInUserType, location);
  const shouldCommerceAppBeRendered = determineShouldCommerceAppBeRendered(
    loggedInUserType,
    location
  );
  const shouldSupportAppBeRendered = determineShouldSupportAppBeRendered(
    loggedInUserType,
    location
  );
  const shouldSuperAdminAppBeRendered = determineShouldSuperAdminAppBeRendered(
    loggedInUserType,
    location
  );

  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);

  const isOnboardingPath = isPathOnboarding(location);
  const isNoAuthPath = isPathNoAuth(location);

  const callBaseApis = () => {
    fetchWorkspacesReq();
    getUserPermissionsReq();
    navigate(ALL_ROUTES.HOME_PAGE.path);
  };

  useEffect(() => {
    if (shouldCommerceAppBeRendered && loggedInUserType === 'distributor') {
      const url = location.pathname;
      const urlParts = url.split('/');
      const principalIndex = urlParts.indexOf('principal');

      if (principalIndex !== -1 && principalIndex < urlParts.length - 1) {
        const name = urlParts[principalIndex + 1];
        const foundPrincipal = linkedWorkSpaces?.find((item) => {
          return item?.spaceName?.split(' ').join('-') === name;
        });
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
          }
        }
      }
    }
  }, []);

  // Move navigation logic into useEffect to prevent infinite re-renders
  useEffect(() => {
    if (location.pathname === 'signup') {
      window.location.href = signupUrl;
    }
    if (location.pathname === '/') {
      navigate(ALL_ROUTES.HOME_PAGE.path);
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    if (isAuthenticated && isOnboardingPath) {
      if (loggedInUserType === 'super-admin') {
        navigate(USERS_LIST.PRINCIPAL_USERS);
      } else if (loggedInUserType === 'support') {
        navigate(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
      } else {
        navigate(ALL_ROUTES.HOME_PAGE.path, {
          replace: true,
          state: { refUrl: location.pathname + location.search },
        });
      }
    } else if (!isAuthenticated && !isOnboardingPath && !isNoAuthPath) {
      navigate(ALL_ROUTES.LOGIN.path, {
        replace: true,
        state: { refUrl: location.pathname + location.search },
      });
    }
  }, [location.pathname, location.search, navigate]);

  useEffect(() => {
    if (encodedData) {
      const decodedString = atob(encodedData);
      const parsedData = JSON.parse(decodedString);
      finService.trackEvent(TrackEventType.SIGNUP_DESKTOP_LOGIN);

      dispatch(onAuthSuccess(parsedData));
      dispatch(authenticate());
    }
  }, [encodedData]);

  useEffect(() => {
    if (fetchWorkspacesRes.isSuccess && fetchWorkspacesRes.data) {
      if (!_.isEmpty(fetchWorkspacesRes.data)) {
        dispatch(authenticate());
        // navigate(ALL_ROUTES.HOME_PAGE.path);
      }
    }
  }, [fetchWorkspacesRes.isSuccess, fetchWorkspacesRes.data, navigate]);

  useEffect(() => {
    if (token && encodedData) {
      callBaseApis();
    }
  }, [token, encodedData]);

  if (!isAuthenticated && !isOnboardingPath && !isNoAuthPath) {
    return (
      <Navigate
        to={ALL_ROUTES.LOGIN.path}
        replace
        state={{ refUrl: location.pathname + location.search }}
      />
    );
  }

  if (isNoAuthPath) {
    return (
      <Routes>
        {noAuthRoutes.map((route) => (
          <Route
            key={route.value}
            path={route.value}
            element={permissions(route.permissions, route.element)}
          />
        ))}
      </Routes>
    );
  }

  if (isAuthenticated && isOnboardingPath) {
    if (loggedInUserType === 'super-admin' || loggedInUserType === 'support') {
      return undefined;
    }
    return (
      <Navigate
        to={ALL_ROUTES.HOME_PAGE.path}
        replace
        state={{ refUrl: location.pathname + location.search }}
      />
    );
  }

  return (
    <>
      {!isAuthenticated ? (
        <Routes>
          {onboardingRoutes.map((route) => (
            <Route
              key={route.value}
              path={route.value}
              element={permissions(route.permissions, route.element)}
            />
          ))}
          {noAuthRoutes.map((route) => (
            <Route
              key={route.value}
              path={route.value}
              element={permissions(route.permissions, route.element)}
            />
          ))}
        </Routes>
      ) : shouldTurnoverSchemesAppBeRendered ? (
        <Layout>
          <TurnoverSchemesWebApp />
        </Layout>
      ) : shouldCommerceAppBeRendered ? (
        <Layout>
          <CommerceWebApp />
        </Layout>
      ) : shouldCommunicationAppBeRendered ? (
        <Layout>
          <CommsWebApp />
        </Layout>
      ) : shouldSupportAppBeRendered ? (
        <Layout>
          <SupportWebApp />
        </Layout>
      ) : shouldSuperAdminAppBeRendered ? (
        <Layout>
          <SuperAdminWebApp />
        </Layout>
      ) : (
        <Routes>
          {settingsRoutes.map((route) => (
            <Route
              key={route.value}
              path={route.value}
              element={
                <Layout>{permissions(route.permissions, route.element)}</Layout>
              }
            />
          ))}
          {noAuthRoutes.map((route) => (
            <Route
              key={route.value}
              path={route.value}
              element={permissions(route.permissions, route.element)}
            />
          ))}
          {miscSellerAppRoutes.map((route) => (
            <Route
              key={route.value}
              path={route.value}
              element={
                <Layout>{permissions(route.permissions, route.element)}</Layout>
              }
            />
          ))}
          {loggedInUserType !== 'distributor' &&
            nonDistrubutorRoutes.map((route) => (
              <Route
                key={route.value}
                path={route.value}
                element={
                  <Layout>
                    {permissions(route.permissions, route.element)}
                  </Layout>
                }
              />
            ))}
          <Route path="*" element={<PageNotFoundLayout />} />
        </Routes>
      )}
      <OrdersCart />
      <PushNotificationPopUp />
    </>
  );
};

const permissionWrapper = (
  hasPermission: boolean,
  Children: React.FC,
  location: Location
) => {
  console.log('hasPermission', hasPermission);
  if (!hasPermission) {
    console.log('hasPermission permissionMissing', location);
    return (
      <Navigate
        to={ALL_ROUTES.HOME_PAGE.path}
        replace
        state={{ from: location }}
      />
    );
  }

  return <Children />;
};

export default AppNavigator;
