import React, { lazy, useEffect } from 'react';
import {
  Route,
  Routes,
  Navigate,
  useLocation,
  matchRoutes,
  useNavigate,
  Location,
} from 'react-router-dom';
import {
  SupportWebApp,
  SuperAdminWebApp,
  CommerceWebApp,
  CommsWebApp,
  SalesMemberDetailsFromReportScreen,
  SellerSurveyCreator,
  SellerSurveyRenderer,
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
  getUserId,
  getUserChannelGroups,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  SUPPORT_USER_ROUTES,
} from '@zonofi/shared';
import BaseLayout from './base-layout/base-layout-new';
import { OrdersCart } from '@zonofi/commerce-cart-stack';
import _ from 'lodash';
import { useUpdateNavigateMethodsInStore } from './update-navigate-methods-in-store';
import { HEADER_TRUE_PATHS } from './header-true-paths';
import onboardingRoutes from './routes-split/onboardingRoutes';
import settingsRoutes from './routes-split/settingsRoutes';
import miscSellerAppRoutes from './routes-split/miscSellerAppRoutes';
import { PushNotificationPopUp } from '@zonofi/seller-design-system';
import { usePubNub } from 'pubnub-react';
import { usePubnubListener } from '@zonofi/chats-common';
import { useApplySiftFromReduxStore } from '../../helpers/apply-sift-from-redux-store';
import nonDistrubutorRoutes from './routes-split/nonDistributorRoutes';
import { useHandleLastVisitTime } from '@zonofi/chats-web';

const AppNavigator: React.FC = () => {
  const pubnub = usePubNub();
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();
  const navigate = useNavigate();
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const userPermissions = useAppSelector(getUserPermissions);
  const userId = useAppSelector(getUserId);
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);
  const channelGroups = useAppSelector(getUserChannelGroups);

  useUpdateNavigateMethodsInStore();
  useEffect(() => {
    if (userId) pubnub.setUUID(userId);
  }, [userId]);

  usePubnubListener();
  useHandleLastVisitTime();

  useApplySiftFromReduxStore(location, navigate);

  const permissions = (permissions: string[], element: React.FC) => {
    const hasPermission =
      (userPermissions &&
        permissions.some((item) => userPermissions.includes(item))) ||
      _.isEmpty(permissions);

    return permissionWrapper(hasPermission, element, location);
  };

  const PageNotFoundLayout = lazy(() =>
    import('../../screens').then(({ PageNotFoundLayout }) => ({
      default: PageNotFoundLayout,
    }))
  );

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

  const shouldHeaderBeRendered = determineShouldHeaderBeRendered(
    location,
    loggedInUserType
  );
  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);
  const shouldSettingsHeaderBeRendered =
    determineShouldSettingsHeaderBeRendered(location);

  if (location.pathname === '/') {
    navigate(ALL_ROUTES.HOME_PAGE.path);
  }

  if (isLoggedInOnBehalf) {
    navigate(ALL_ROUTES.HOME_PAGE.path);
  }

  useEffect(() => {
    const isOnboardingPath = onboardingRoutes
      .map((route) => route.value)
      .includes(location.pathname);

    if (isAuthenticated && isOnboardingPath) {
      navigate(ALL_ROUTES.HOME_PAGE.path, {
        replace: true,
        state: { refUrl: location.pathname + location.search },
      });
    } else if (!isAuthenticated && !isOnboardingPath) {
      navigate(ALL_ROUTES.LOGIN.path, {
        replace: true,
        state: { refUrl: location.pathname + location.search },
      });
    }
  }, []);

  useEffect(() => {
    if (pubnub && userId) {
      try {
        pubnub.setUUID(userId);

        if (channelGroups.length !== 0) {
          pubnub.subscribe({
            channels: [],
            channelGroups: channelGroups,
          });
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [channelGroups, userId]);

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

  if (
    isAuthenticated &&
    onboardingRoutes.map(({ value }) => value).includes(location.pathname)
  ) {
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
        </Routes>
      ) : shouldCommerceAppBeRendered ? (
        <BaseLayout
          header={shouldHeaderBeRendered && !shouldSettingsHeaderBeRendered}
          settingsHeader={shouldSettingsHeaderBeRendered}
          configSettingsHeader={false}
          component={<CommerceWebApp />}
        />
      ) : shouldCommunicationAppBeRendered ? (
        <BaseLayout header={false} component={<CommsWebApp />} />
      ) : shouldSupportAppBeRendered ? (
        <BaseLayout header={true} component={<SupportWebApp />} />
      ) : shouldSuperAdminAppBeRendered ? (
        <BaseLayout header={true} component={<SuperAdminWebApp />} />
      ) : (
        <Routes>
          <Route
            key={ALL_ROUTES.SALES_TEAM_ACTIVITY_MEMBER_DETAILS.path}
            path={ALL_ROUTES.SALES_TEAM_ACTIVITY_MEMBER_DETAILS.path}
            element={
              <BaseLayout
                component={permissions(
                  ['product_read'],
                  SalesMemberDetailsFromReportScreen
                )}
              />
            }
          />
          {settingsRoutes.map((route) => (
            <Route
              key={route.value}
              path={route.value}
              element={
                <BaseLayout
                  header={true}
                  component={permissions(route.permissions, route.element)}
                />
              }
            />
          ))}
          {miscSellerAppRoutes.map((route) => (
            <Route
              key={route.value}
              path={route.value}
              element={
                <BaseLayout
                  component={permissions(route.permissions, route.element)}
                  header={false}
                />
              }
            />
          ))}
          {loggedInUserType !== 'distributor' &&
            nonDistrubutorRoutes.map((route) => (
              <Route
                key={route.value}
                path={route.value}
                element={
                  <BaseLayout
                    component={permissions(route.permissions, route.element)}
                    header={false}
                  />
                }
              />
            ))}
          <Route
            path="/admin/survey"
            element={
              <BaseLayout
                component={permissions([], SellerSurveyCreator)}
                header={false}
              />
            }
          />
          <Route
            path="/admin/surveyform"
            element={
              <BaseLayout
                component={permissions([], SellerSurveyRenderer)}
                header={false}
              />
            }
          />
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
        'workspace-config',
      ].includes(location.pathname.split('/').slice(-1)[0])
    ) {
      matching = true;
    }
  }

  return matching;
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

function determineShouldSettingsHeaderBeRendered(location: Location) {
  let matching = false;
  if (location.pathname.split('/').includes('settings')) {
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
  if (!hasPermission) {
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
