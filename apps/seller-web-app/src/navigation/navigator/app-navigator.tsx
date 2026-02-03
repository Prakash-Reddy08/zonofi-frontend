import React, { lazy, useEffect, useMemo } from 'react';
import {
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
  useRoutes,
} from 'react-router-dom';
import _ from 'lodash';
import {
  dispatch,
  getIsAuthenticated,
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
import {
  ALL_ROUTES,
  AppLayoutSkeleton,
  SUPPORT_USER_ROUTES,
  USERS_LIST,
} from '@zonofi/shared';
import { getConfigValue } from '@zonofi/common';
import {
  determineShouldCommerceAppBeRendered,
  determineShouldCommunicationAppBeRendered,
  determineShouldSuperAdminAppBeRendered,
  determineShouldSupportAppBeRendered,
  determineShouldTurnoverSchemesAppBeRendered,
  isPathOnboarding,
  isPathNoAuth,
} from './utils/determine-app-render';

import { Layout } from '../layout';
import { privateRoutes, publicRoutes } from './routes-split/allSellerRoutes';

// -------------------------
// 🔥 LAZY REMOTES (CRITICAL)
// -------------------------
const CommerceWebApp = lazy(() =>
  import('../../remotes/commerce').then((res) => ({
    default: res.CommerceWebApp,
  }))
);
const CommsWebApp = lazy(() =>
  import('../../remotes/comms').then((res) => ({ default: res.CommsWebApp }))
);
const SupportWebApp = lazy(() =>
  import('../../remotes/support').then((res) => ({
    default: res.SupportWebApp,
  }))
);
const SuperAdminWebApp = lazy(() =>
  import('../../remotes/super-admin').then((res) => ({
    default: res.SuperAdminWebApp,
  }))
);
const TurnoverSchemesWebApp = lazy(() =>
  import('../../remotes/turnover-schemes').then((res) => ({
    default: res.TurnoverSchemesWebApp,
  }))
);

const AppNavigator: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const loggedInUserType = useGetLoggedInUserType();
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const token = useAppSelector(getToken);

  const encodedData = searchParams.get('data');
  const signupUrl = getConfigValue('SIGNUP_URL');

  const [fetchWorkspacesReq, fetchWorkspacesRes] = useLazyGetWorkspaceQuery();
  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();

  const isOnboardingPath = isPathOnboarding(location);
  const isNoAuthPath = isPathNoAuth(location);

  const routesConfig = useMemo(
    () => (!isOnboardingPath && !isNoAuthPath ? privateRoutes : publicRoutes),
    [isOnboardingPath, isNoAuthPath]
  );

  const routingElement = useRoutes(routesConfig);

  const resolveRemoteApp = () => {
    if (
      determineShouldTurnoverSchemesAppBeRendered(loggedInUserType, location)
    ) {
      return <TurnoverSchemesWebApp />;
    }

    if (determineShouldCommerceAppBeRendered(loggedInUserType, location)) {
      return <CommerceWebApp />;
    }

    if (determineShouldCommunicationAppBeRendered(location, loggedInUserType)) {
      return <CommsWebApp />;
    }

    if (determineShouldSupportAppBeRendered(loggedInUserType, location)) {
      return <SupportWebApp />;
    }

    if (determineShouldSuperAdminAppBeRendered(loggedInUserType, location)) {
      return <SuperAdminWebApp />;
    }

    return routingElement;
  };

  useEffect(() => {
    if (location.pathname === 'signup') {
      window.location.href = signupUrl;
    }
    if (location.pathname === '/') {
      navigate(ALL_ROUTES.HOME_PAGE.path);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (encodedData) {
      const parsedData = JSON.parse(atob(encodedData));
      finService.trackEvent(TrackEventType.SIGNUP_DESKTOP_LOGIN);
      dispatch(onAuthSuccess(parsedData));
      dispatch(authenticate());
    }
  }, [encodedData]);

  useEffect(() => {
    if (token && encodedData) {
      fetchWorkspacesReq();
      getUserPermissionsReq();
      navigate(ALL_ROUTES.HOME_PAGE.path);
    }
  }, [token, encodedData]);

  // -------------------------
  // 🔹 RENDER
  // -------------------------
  if (!isAuthenticated && !isOnboardingPath && !isNoAuthPath) {
    return (
      <>
        <AppLayoutSkeleton />
        <Navigate
          to={ALL_ROUTES.LOGIN.path}
          replace
          state={{ refUrl: location.pathname + location.search }}
        />
      </>
    );
  }

  if (isAuthenticated && isOnboardingPath) {
    if (loggedInUserType === 'super-admin') {
      return (
        <>
          <AppLayoutSkeleton />
          <Navigate
            to={USERS_LIST.PRINCIPAL_USERS}
            replace
            state={{ refUrl: location.pathname + location.search }}
          />
        </>
      );
    } else if (loggedInUserType === 'support') {
      return (
        <>
          <AppLayoutSkeleton />
          <Navigate
            to={SUPPORT_USER_ROUTES.CUSTOMERS_LIST}
            replace
            state={{ refUrl: location.pathname + location.search }}
          />
        </>
      );
    }

    return (
      <>
        <AppLayoutSkeleton />
        <Navigate
          to={ALL_ROUTES.HOME_PAGE.path}
          replace
          state={{ refUrl: location.pathname + location.search }}
        />
      </>
    );
  }

  if (!isOnboardingPath && !isNoAuthPath) {
    return <Layout>{resolveRemoteApp()}</Layout>;
  }

  return routingElement;
};

export default AppNavigator;
