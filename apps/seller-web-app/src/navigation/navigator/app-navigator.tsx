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
  AppsSubscriptionLayout,
  CreateHierarchyLayout,
  HierarchyListLayout,
  HierarchyGroupLayout,
  CreateGroupsLayout,
  HierarchySegmentationLayout,
  UploadedBulkFileView,
  ERPDataSyncPreview,
  MobileWarningScreen,
  SalesMemberDetailsFromReportScreen,
  ERPColumnMapping,
} from '../../screens';
import {
  dispatch,
  getIsAuthenticated,
  getIsLoggedInOnBehalf,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getUserData,
  getUserPermissions,
  getWorkspaceId,
  updateInviteChannelData,
  updateSelectedPrincipal,
  updateUnreadMessageCount,
  useAppSelector,
  useGetLoggedInUserType,
  LoggedInUserType,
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
import { useGlobalKeyboardEvents } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { useUpdateNavigateMethodsInStore } from './update-navigate-methods-in-store';
import { HEADER_TRUE_PATHS } from './header-true-paths';
import { FavIcon } from '../../favIcon';
import onboardingRoutes from './routes-split/onboardingRoutes';
import settingsRoutes from './routes-split/settingsRoutes';
import miscSellerAppRoutes from './routes-split/miscSellerAppRoutes';
import { PushNotificationPopUp } from '@zonofi/seller-design-system';
import { usePubNub } from 'pubnub-react';
import { usePubnubListener } from '@zonofi/chats-common';
import { useGetUnreadMessageCount } from '@zonofi/chats-common';
import { useApplySiftFromReduxStore } from '../../helpers/apply-sift-from-redux-store';

const AppNavigator: React.FC = () => {
  const pubnub = usePubNub();
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();
  const navigate = useNavigate();
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const userPermissions = useAppSelector(getUserPermissions);
  const globalKeydownHandler = useGlobalKeyboardEvents(navigate);
  const userId = useAppSelector(getUserData)?.id;
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);
  useUpdateNavigateMethodsInStore();

  useEffect(() => {
    if (userId) pubnub.setUUID(userId);
  }, [userId]);

  usePubnubListener();
  const { unreadMessages } = useGetUnreadMessageCount(
    selectedPrincipalAccount?.principalWorkspaceId || workspaceId || ''
  );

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

  const isMobileDevice = () => {
    return window.matchMedia('(max-width: 767px)').matches;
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

  const shouldHeaderBeRendered = determineShouldHeaderBeRendered(
    location,
    loggedInUserType
  );
  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);
  const shouldSettingsHeaderBeRendered =
    determineShouldSettingsHeaderBeRendered(location);

  useEffect(() => {
    if (location.pathname === '/') {
      navigate(ALL_ROUTES.HOME_PAGE.path);
    }
  }, []);

  useEffect(() => {
    if (isLoggedInOnBehalf) {
      navigate(ALL_ROUTES.HOME_PAGE.path);
    }
  }, [isLoggedInOnBehalf]);

  useEffect(() => {
    document.addEventListener('keydown', globalKeydownHandler);
    return () => {
      document.removeEventListener('keydown', globalKeydownHandler);
    };
  }, [selectedPrincipalAccount]);

  useEffect(() => {
    dispatch(updateUnreadMessageCount(unreadMessages));
  }, [unreadMessages]);

  useEffect(() => {
    if (pubnub) {
      try {
        const channelGroup = `${userId}_CGD`;
        const inboundChannel = `${userId}_inbound_v1`;
        pubnub.subscribe({
          channels: [`${userId}_zonofi_alerts`, inboundChannel],
          channelGroups: [channelGroup],
          withPresence: true,
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, [pubnub, userId]);

  useEffect(() => {
    if (userId) pubnub.setUUID(userId);
  }, [userId]);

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

  // if (isMobileDevice()) {
  //   return <MobileWarningScreen />;
  // }

  return (
    <>
      <FavIcon />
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
                  component={permissions(
                    route.permissions,
                    route.element
                    // route.isSellerPath
                  )}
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
                  component={permissions(
                    route.permissions,
                    route.element
                    // route.isSellerPath
                  )}
                  header={false}
                />
              }
            />
          ))}
          {loggedInUserType !== 'distributor' && (
            <>
              <Route
                key={ALL_ROUTES.CONFIGURATIONS.path}
                path={ALL_ROUTES.CONFIGURATIONS.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.CONFIGURATIONS.permissions],
                      AppsSubscriptionLayout
                    )}
                  />
                }
              />
              <Route
                key={ALL_ROUTES.HIERARCHY_CREATE.path}
                path={ALL_ROUTES.HIERARCHY_CREATE.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.HIERARCHY_CREATE.permissions],
                      CreateHierarchyLayout
                    )}
                  />
                }
              />
              <Route
                key={ALL_ROUTES.HIERARCHY_LIST.path}
                path={ALL_ROUTES.HIERARCHY_LIST.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.HIERARCHY_LIST.permissions],
                      HierarchyListLayout
                    )}
                  />
                }
              />

              <Route
                key={ALL_ROUTES.HIERARCHY_GROUP.path}
                path={ALL_ROUTES.HIERARCHY_GROUP.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.HIERARCHY_GROUP.permissions],
                      HierarchyGroupLayout
                    )}
                  />
                }
              />

              <Route
                key={ALL_ROUTES.HIERARCHY_GROUP_CREATE.path}
                path={ALL_ROUTES.HIERARCHY_GROUP_CREATE.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.HIERARCHY_GROUP_CREATE.permissions],
                      CreateGroupsLayout
                    )}
                  />
                }
              />

              <Route
                key={ALL_ROUTES.HIERARCHY_SEGMENTATION.path}
                path={ALL_ROUTES.HIERARCHY_SEGMENTATION.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.HIERARCHY_SEGMENTATION.permissions],
                      HierarchySegmentationLayout
                    )}
                  />
                }
              />
              <Route
                key={ALL_ROUTES.BULK_IMPORT_DETAILS.path}
                path={ALL_ROUTES.BULK_IMPORT_DETAILS.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.BULK_IMPORT_DETAILS.permissions],
                      UploadedBulkFileView
                    )}
                  />
                }
              />
              <Route
                key={ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path}
                path={ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.permissions],
                      ERPDataSyncPreview
                    )}
                  />
                }
              />
              <Route
                key={ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path}
                path={ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [
                        ...ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING
                          .permissions,
                      ],
                      ERPColumnMapping
                    )}
                  />
                }
              />
            </>
          )}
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
    loggedInUserType === 'cfa' || loggedInUserType === 'sales'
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
