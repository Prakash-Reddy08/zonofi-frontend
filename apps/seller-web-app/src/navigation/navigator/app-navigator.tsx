import React, { lazy, useEffect } from 'react';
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
  dispatch,
  getIsAuthenticated,
  getIsLoggedInOnBehalf,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getToken,
  getUserData,
  getUserPermissions,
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
} from '@zonofi/shared';
import BaseLayout from './base-layout/base-layout-new';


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

const AppNavigator: React.FC = () => {
  const loggedInUserType = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();
  const location = useLocation();
  const navigate = useNavigate();
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const userPermissions = useAppSelector(getUserPermissions);
  const globalKeydownHandler = useGlobalKeyboardEvents();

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
  const SupportWebApp = lazy(() =>
    import('../../screens').then(({ SupportWebApp }) => ({
      default: SupportWebApp,
    }))
  );
  const SuperAdminWebApp = lazy(() =>
    import('../../screens').then(({ SuperAdminWebApp }) => ({
      default: SuperAdminWebApp,
    }))
  );
  const LoginLayout = lazy(() =>
    import('../../screens').then(({ LoginLayout }) => ({
      default: LoginLayout,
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

  const PageNotFoundLayout = lazy(() =>
    import('../../screens').then(({ PageNotFoundLayout }) => ({
      default: PageNotFoundLayout,
    }))
  );
  const AppsSubscriptionLayout = lazy(() =>
    import('../../screens').then(({ AppsSubscriptionLayout }) => ({
      default: AppsSubscriptionLayout,
    }))
  );
  const CreateHierarchyLayout = lazy(() =>
    import('../../screens').then(({ CreateHierarchyLayout }) => ({
      default: CreateHierarchyLayout,
    }))
  );
  const HierarchyListLayout = lazy(() =>
    import('../../screens').then(({ HierarchyListLayout }) => ({
      default: HierarchyListLayout,
    }))
  );
  const HierarchyGroupLayout = lazy(() =>
    import('../../screens').then(({ HierarchyGroupLayout }) => ({
      default: HierarchyGroupLayout,
    }))
  );
  const CreateGroupsLayout = lazy(() =>
    import('../../screens').then(({ CreateGroupsLayout }) => ({
      default: CreateGroupsLayout,
    }))
  );
  const HierarchySegmentationLayout = lazy(() =>
    import('../../screens').then(({ HierarchySegmentationLayout }) => ({
      default: HierarchySegmentationLayout,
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
          return item?.spaceName === name;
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
  const token = useAppSelector(getToken);
  const userData = useAppSelector(getUserData);

  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);

  const shouldSettingsHeaderBeRendered =
    determineShouldSettingsHeaderBeRendered(location, loggedInUserType);

  useUpdateNavigateMethodsInStore();
  const userRoles = useAppSelector(getUserRoles);
  useEffect(() => {
    if (location.pathname === '/') {
      navigate(ALL_ROUTES.HOME_PAGE.path);
    }
  }, []);

  useEffect(() => {
    if (
      token &&
      !_.isEmpty(token) &&
      (userData?.isEmailVerified || userData?.isVerified) &&
      !['support', 'super-admin'].includes(loggedInUserType)
    ) {
      dispatch(
        userApi.endpoints.getUserPermissions.initiate({
          roleSlugs: userRoles || [],
        })
      );
      // dispatch(getUserPermissions({ roleSlugs: userRoles || [] }));
    }
  }, [token, userRoles]);
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);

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

  const permissionWrapper = (
    permissions: Array<string>,
    Children: React.FC,
    isSellerPath?: boolean
  ) => {
    const hasPermission =
      userPermissions &&
      permissions.some((item) => userPermissions.includes(item));

    if (!_.isEmpty(permissions) && !hasPermission) {
      return (
        <Navigate
          to={ALL_ROUTES.HOME_PAGE.path}
          replace
          state={{ from: location }}
        />
      );
    }

    if (isSellerPath) {
      if (loggedInUserType === 'distributor') {
        return (
          <Navigate
            to={ALL_ROUTES.HOME_PAGE.path}
            replace
            state={{ from: location }}
          />
        );
      }
    }

    return <Children />;
  };

  return (
    <>
      <FavIcon connectedPOD={connectedPOD.pod} />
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
      ) : // : shouldCommunicationAppBeRendered ? (
      //   <BaseLayout header={false} component={<CommunicationWebAppScreen />} />
      // )
      shouldSupportAppBeRendered ? (
        <BaseLayout header={true} component={<SupportWebApp />} />
      ) : shouldSuperAdminAppBeRendered ? (
        <BaseLayout header={true} component={<SuperAdminWebApp />} />
      ) : (
        <Routes>
          {connectedPOD.pod === 'pharmConnect' ? (
            onboardingRoutes.map((route) => (
              <Route
                key={route.value}
                path={route.value}
                element={permissionWrapper(route.permissions, route.element)}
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
              element={
                <BaseLayout
                  header={true}
                  component={permissionWrapper(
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
                  component={permissionWrapper(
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
                    component={permissionWrapper(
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
                    component={permissionWrapper(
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
                    component={permissionWrapper(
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
                    component={permissionWrapper(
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
                    component={permissionWrapper(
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
                    component={permissionWrapper(
                      [...ALL_ROUTES.HIERARCHY_SEGMENTATION.permissions],
                      HierarchySegmentationLayout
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
                  component={permissionWrapper(
                    route.permissions,
                    route.element
                  )}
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
                component={permissionWrapper(
                  ALL_ROUTES.CLAIMS_LIST.permissions,
                  ClaimsAppWebView
                )}
              />
            }
          />

          <Route
            path={ALL_ROUTES.ORDER_LIST.path}
            element={
              <BaseLayout
                header={true}
                component={permissionWrapper(
                  ALL_ROUTES.ORDER_LIST.permissions,
                  OrdersAppWebView
                )}
              />
            }
          />
          <Route path="*" element={<PageNotFoundLayout />} />
        </Routes>
      )}
    </>
  );
};

// const RequireAuth = () => {
//   const isAuthenticated = useAppSelector(getIsAuthenticated);
//   const location = useLocation();

//   if (!isAuthenticated) {
//     return (
//       <Navigate
//         to={'/login'}
//         replace
//         state={{ refUrl: location?.state?.from?.pathname }}
//       />
//     );
//   }

//   return <Outlet />;
// };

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
        'workspace-config'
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

function determineShouldSupportAppBeRendered(
  loggedInUserType: loggedInUserType,
  location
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
  location
) {
  // console.log(
  //   loggedInUserType,
  //   location,
  //   ALL_ROUTES.LOGIN.path,
  //   'locationlocationlocation'
  // );
  if (
    loggedInUserType === 'super-admin' &&
    location.pathname !== ALL_ROUTES.LOGIN.path &&
    location.pathname !== ALL_ROUTES.OTP.path
  ) {
    return true;
  }
  return false;
}

export default AppNavigator;
