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
  AppsSubscriptionLayout,
  CreateHierarchyLayout,
  HierarchyListLayout,
  HierarchyGroupLayout,
  CreateGroupsLayout,
  HierarchySegmentationLayout,
  WhatsAppOnboardingScreen,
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
  updatePrincipalWorkspaceDetails,
  updateSelectedPrincipal,
  updateUnreadMessageCount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  getZonoMoneyRoute,
  CUSTOMER_COMMERCE_APP_ROUTES,
  useGetUnreadMessageCount,
} from '@zonofi/shared';
import BaseLayout from './base-layout/base-layout-new';
import { OrdersCart } from '@zonofi/commerce-masters-stack';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
  loggedInUserType,
  useGlobalKeyboardEvents,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import { useUpdateNavigateMethodsInStore } from './update-navigate-methods-in-store';
import { HEADER_TRUE_PATHS } from './header-true-paths';
import { FavIcon } from '../../favIcon';
import onboardingRoutes from './routes-split/onboardingRoutes';
import settingsRoutes from './routes-split/settingsRoutes';
import miscSellerAppRoutes from './routes-split/miscSellerAppRoutes';
import zonoMoneyRoutes from './routes-split/zonoMoneyRoutes';
import { PushNotificationPopUp } from '@zonofi/seller-design-system';
import { PubNubProvider } from 'pubnub-react';
import PubNub from 'pubnub';
import { UploadedBulkFileView } from '../../screens/BulkImports/uploadedImportView';

const Navigator: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const userId = useAppSelector(getUserData)?.id;
  const [pubnub, setPubnub] = React.useState<PubNub | null>(null);

  useEffect(() => {
    if (userId) {
      const newPubnub = new PubNub({
        publishKey: 'pub-c-dee0079a-1b86-4aaa-bb3b-23fc1003cd4f',
        subscribeKey: 'sub-c-b41fd847-13c4-4a79-8285-19a3e383643c',
        secretKey: 'sec-c-MzViNGQzZjYtMWQzNi00ZTA1LWI2ZGYtYjU1MTg2OWEyYzNi',
        userId: userId,
      });
      setPubnub(newPubnub);
    }
  }, [userId]);

  useEffect(() => {
    if (!pubnub) return;

    (pubnub as any)._config._addPnsdkSuffix(
      'chat-components',
      '__PLATFORM__/__VERSION__'
    );
  }, [pubnub]);

  if (!isAuthenticated) return <AuthNavigator />;

  if (!pubnub) return <AppNavigator />;

  return (
    <PubNubProvider client={pubnub}>
      <AppNavigator pubnub={pubnub} />
    </PubNubProvider>
  );
};

interface AppNavigatorProps {
  pubnub?: PubNub;
}

const AppNavigator: React.FC<AppNavigatorProps> = ({ pubnub }) => {
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();
  const navigate = useNavigate();
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const userPermissions = useAppSelector(getUserPermissions);
  const globalKeydownHandler = useGlobalKeyboardEvents();
  const userId = useAppSelector(getUserData)?.id;
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);

  const { unreadMessages } = useGetUnreadMessageCount(
    pubnub,
    selectedPrincipalAccount?.principalWorkspaceId || workspaceId || ''
  );

  const CommerceWebApp = lazy(() =>
    import('../../screens').then(({ CommerceWebApp }) => ({
      default: CommerceWebApp,
    }))
  );
  const CommunicationWebAppScreen = lazy(() =>
    import('../../screens').then(({ CommunicationWebAppScreen }) => ({
      default: CommunicationWebAppScreen,
    }))
  );
  const ClaimsAppWebView = lazy(() =>
    import('../../screens').then(({ ClaimsAppWebView }) => ({
      default: ClaimsAppWebView,
    }))
  );
  const OrdersAppWebView = lazy(() =>
    import('../../screens').then(({ OrdersAppWebView }) => ({
      default: OrdersAppWebView,
    }))
  );
  const ChequeBookPartyListLayout = lazy(() =>
    import('../../screens').then(({ ChequeBookPartyListLayout }) => ({
      default: ChequeBookPartyListLayout,
    }))
  );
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
    navigate(ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path);
    if (loggedInUserType === 'distributor') {
      const foundPrincipal = linkedWorkSpaces?.find((item) => {
        return item?.principalWorkspaceId === principalWorkspaceId;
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
  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);
  const shouldSettingsHeaderBeRendered =
    determineShouldSettingsHeaderBeRendered(location);

  useUpdateNavigateMethodsInStore();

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

  React.useEffect(() => {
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
  }, [pubnub, unreadMessages, userId]);

  // const handleMessage = useCallback(
  //   (message: MessageEnvelope) => {
  //     dispatch(
  //       updateUnreadMessageCount({
  //         [message.channel]: {
  //           ...unreadMessages[message.channel],
  //           count: unreadMessages[message.channel].count + 1,
  //         },
  //       })
  //     );
  //   },
  //   [unreadMessages]
  // );

  // React.useEffect(() => {
  //   const listener = {
  //     message: (m: MessageEnvelope) => handleMessage(m),
  //   };

  //   if (pubnub) {
  //     try {
  //       pubnub.addListener(listener);
  //     } catch (e) {
  //       console.error(e);
  //     }
  //   }
  //   return () => {
  //     if (pubnub && pubnub.removeListener) {
  //       pubnub.removeListener(listener);
  //     }
  //   };
  // }, [handleMessage, pubnub]);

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

  const permissions = (permissions: string[], element: React.FC) => {
    const hasPermission =
      (userPermissions &&
        permissions.some((item) => userPermissions.includes(item))) ||
      _.isEmpty(permissions);

    return permissionWrapper(hasPermission, element, location);
  };

  return (
    <>
      <FavIcon />
      {shouldCommerceAppBeRendered ? (
        <BaseLayout
          header={shouldHeaderBeRendered && !shouldSettingsHeaderBeRendered}
          settingsHeader={shouldSettingsHeaderBeRendered}
          configSettingsHeader={
            loggedInUserType === 'principal'
              ? [
                  PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS,
                  PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_GROUP_SETTINGS,
                  PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_CONFIGURATION_SETTINGS,
                  PRINCIPAL_COMMERCE_APP_ROUTES.WORKSPACE_SETTINGS,
                ].includes(location.pathname)
              : false
          }
          component={<CommerceWebApp />}
        />
      ) : shouldCommunicationAppBeRendered ? (
        <BaseLayout header={true} component={<CommunicationWebAppScreen />} />
      ) : shouldSupportAppBeRendered ? (
        <BaseLayout header={true} component={<SupportWebApp />} />
      ) : shouldSuperAdminAppBeRendered ? (
        <BaseLayout header={true} component={<SuperAdminWebApp />} />
      ) : (
        <Routes>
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
                />
              }
            />
          ))}
          {loggedInUserType === 'principal' && (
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
                key={ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path}
                path={ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path}
                element={
                  <BaseLayout
                    component={permissions(
                      [...ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.permissions],
                      WhatsAppOnboardingScreen
                    )}
                  />
                }
              />
            </>
          )}

          {zonoMoneyRoutes.map((route) => (
            <Route
              key={route.value[0]}
              path={getZonoMoneyRoute(route.value[0], route.value[1])}
              element={
                <BaseLayout
                  header={true}
                  component={permissions(route.permissions, route.element)}
                />
              }
            />
          ))}

          {/* ZONO APP CASES */}
          <Route
            path={ALL_ROUTES.CLAIMS_LIST.path}
            element={
              <BaseLayout
                header={true}
                component={permissions(
                  ALL_ROUTES.CLAIMS_LIST.permissions,
                  ClaimsAppWebView
                )}
              />
            }
          />

          <Route
            path={
              ALL_ROUTES.COMMERCE_BASE_ROUTE.path + ALL_ROUTES.CHEQUE_BOOK.path
            }
            element={
              <BaseLayout
                header={true}
                component={permissions(
                  ALL_ROUTES.CHEQUE_BOOK.permissions,
                  ChequeBookPartyListLayout
                )}
              />
            }
          />
          <Route
            path={ALL_ROUTES.ORDER_LIST.path}
            element={
              <BaseLayout
                header={true}
                component={permissions(
                  ALL_ROUTES.ORDER_LIST.permissions,
                  OrdersAppWebView
                )}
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
    location.pathname.split('/').includes('thread')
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
  loggedInUserType: loggedInUserType,
  location: Location
) {
  if (
    loggedInUserType === 'support' &&
    location.pathname !== ALL_ROUTES.LOGIN.path &&
    location.pathname !== ALL_ROUTES.OTP.path
  ) {
    return true;
  }
  return false;
}

function determineShouldSuperAdminAppBeRendered(
  loggedInUserType: loggedInUserType,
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

const AuthNavigator = () => {
  const connectedPOD = useGetConnectedPOD();
  const LoginLayout = lazy(() =>
    import('../../screens').then(({ LoginLayout }) => ({
      default: LoginLayout,
    }))
  );
  const location = useLocation();
  const userPermissions = useAppSelector(getUserPermissions);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ALL_ROUTES.HOME_PAGE.path);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (location.pathname === '/') {
      navigate(ALL_ROUTES.LOGIN.path);
    }
  }, []);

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

  const permissions = (permissions: string[], element: React.FC) => {
    const hasPermission =
      (userPermissions &&
        permissions.some((item) => userPermissions.includes(item))) ||
      _.isEmpty(permissions);

    return permissionWrapper(hasPermission, element, location);
  };

  return (
    <Routes>
      {connectedPOD.pod === 'pharmConnect' ? (
        onboardingRoutes.map((route) => (
          <Route
            key={route.value}
            path={route.value}
            element={permissions(route.permissions, route.element)}
          />
        ))
      ) : (
        <Route path={'/login'} element={<LoginLayout />} />
      )}
    </Routes>
  );
};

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

export default Navigator;
