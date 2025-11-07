import React, { lazy, useEffect } from 'react';
import {
  Route,
  Routes,
  Navigate,
  useLocation,
  matchRoutes,
  useNavigate,
  Location,
  useSearchParams,
} from 'react-router-dom';
import {
  SupportWebApp,
  SuperAdminWebApp,
  CommerceWebApp,
  CommsWebApp,
} from '../../screens';
import {
  dispatch,
  getIsAuthenticated,
  getIsLoggedInOnBehalf,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getUserPermissions,
  updateInviteChannelData,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
  LoggedInUserType,
  useLazyGetWorkspaceQuery,
  useLazyGetUserPermissionsQuery,
  authenticate,
  onAuthSuccess,
  getToken,
  finService,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  SUPPORT_USER_ROUTES,
  USERS_LIST,
} from '@zonofi/shared';
import { OrdersCart } from '@zonofi/commerce-cart-stack';
import _ from 'lodash';
import { useUpdateNavigateMethodsInStore } from './update-navigate-methods-in-store';
import onboardingRoutes from './routes-split/onboardingRoutes';
import settingsRoutes from './routes-split/settingsRoutes';
import miscSellerAppRoutes from './routes-split/miscSellerAppRoutes';
import { PushNotificationPopUp } from '@zonofi/seller-design-system';
import { usePubnubListener } from '@zonofi/chats-common';
import { useApplySiftFromReduxStore } from '../../helpers/apply-sift-from-redux-store';
import nonDistrubutorRoutes from './routes-split/nonDistributorRoutes';
import { useHandleLastVisitTime } from '@zonofi/chats-web';
import { Layout } from '../layout';
import { getConfigValue } from '@zonofi/common';
import noAuthRoutes from './routes-split/no-auth-routes';

const PageNotFoundLayout = lazy(() =>
  import('../../screens/PageNotFound/index').then(({ PageNotFoundLayout }) => ({
    default: PageNotFoundLayout,
  }))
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

  if (shouldCommerceAppBeRendered) {
    if (loggedInUserType === 'distributor') {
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
  }

  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);
  const signupUrl = getConfigValue('SIGNUP_URL');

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
    if (isLoggedInOnBehalf && location.pathname !== ALL_ROUTES.HOME_PAGE.path) {
      //   // Allow settings routes for users logged in on behalf
    }
  }, [isLoggedInOnBehalf, navigate, location.pathname, loggedInUserType]);

  const callBaseApis = () => {
    fetchWorkspacesReq();
    getUserPermissionsReq();
    navigate(ALL_ROUTES.HOME_PAGE.path);
  };

  useEffect(() => {
    const isOnboardingPath = onboardingRoutes
      .map((route) => route.value)
      .includes(location.pathname);
    const noAuthPath = noAuthRoutes
      .map((route) => route.value)
      .includes(location.pathname);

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
    } else if (!isAuthenticated && !isOnboardingPath && !noAuthPath) {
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

  if (location.pathname === ALL_ROUTES.CHANNEL_INVITE_ACCEPT.path) {
    const searchParams = new URLSearchParams(location.search);
    const channelId = searchParams.get('channelId');
    const principalWorkspaceId = searchParams.get('principalWorkspaceId');
    dispatch(
      updateInviteChannelData({
        channelId,
        principalWorkspaceId,
        modalOpen: true,
      })
    );

    return <Navigate to={ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path} replace />;
  }

  if (
    !isAuthenticated &&
    !onboardingRoutes.map(({ value }) => value).includes(location.pathname) &&
    !noAuthRoutes.map(({ value }) => value).includes(location.pathname)
  ) {
    return (
      <Navigate
        to={ALL_ROUTES.LOGIN.path}
        replace
        state={{ refUrl: location.pathname + location.search }}
      />
    );
  }

  if (
    isAuthenticated &&
    onboardingRoutes.map(({ value }) => value).includes(location.pathname)
  ) {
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

function determineShouldCommerceAppBeRendered(loggedInUserType, location) {
  const allRoutes =
    loggedInUserType !== 'distributor'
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

  return !_.isEmpty(matches);
}

function determineShouldCommunicationAppBeRendered(location, loggedInUserType) {
  let matching = false;

  if (
    location.pathname.split('/').includes('communication') ||
    location.pathname.split('/').includes('thread') ||
    location.pathname.split('/').includes('campaigns')
  ) {
    matching = true;
  }

  return matching;
}

function determineShouldSupportAppBeRendered(
  loggedInUserType: LoggedInUserType,
  location: Location
) {
  if (
    loggedInUserType === 'support' ||
    location.pathname === SUPPORT_USER_ROUTES.CUSTOMERS_LIST
  ) {
    return true;
  }

  // Only render SupportWebApp for the specific customers list route
  if (location.pathname === SUPPORT_USER_ROUTES.CUSTOMERS_LIST) {
    return true;
  }

  return false;
}

function determineShouldSuperAdminAppBeRendered(
  loggedInUserType: LoggedInUserType,
  location: Location
) {
  if (
    loggedInUserType === 'super-admin' &&
    location.pathname !== ALL_ROUTES.LOGIN.path &&
    location.pathname !== ALL_ROUTES.OTP.path
  ) {
    return true;
  }
  return false;
}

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
