/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react';
import {
  Route,
  Routes,
  Navigate,
  useLocation,
  matchRoutes,
  Outlet,
  matchPath,
} from 'react-router-dom';
import {
  LoginScreen,
  OtpScreen,
  HomeLayout,
  ReportsLayout,
  CommerceWebAppNew,
  PrincipalSelectionLayout,
  InviteLoadingScreen,
  AddMobileScreen,
  FirmDetailsScreen,
  WorkspaceSuccessScreen,
  SentTeamInviteListLayout,
  HierarchyListLayout,
  CreateHierarchyLayout,
  HierarchyGroupLayout,
  CreateGroupsLayout,
  HierarchySegmentationLayout,
  ImportLayout,
  SettingsLayout,
  CommunicationWebAppScreen,
} from '../../screens';
import { getIsAuthenticated, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  CFA_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
} from '@zonofi/shared';
import BaseLayout from './baseLayout';

import { OrdersCart } from '@zonofi/commerce-masters-stack';
import { useGetConnectedPOD, useGetLoggedInUserType } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { useUpdateNavigateMethodsInStore } from './update-navigate-methods-in-store';
import { HEADER_TRUE_PATHS } from './header-true-paths';
import { FavIcon } from '../../favIcon';

// const AppNavigator: React.FC = () => {
//   const loggedInUserType = useGetLoggedInUserType();
//   const location = useLocation();
//   console.log(loggedInUserType, location, 'pharmaRoutes 26');
//   let shouldCommerceAppBeRendered = false;
//   let withHeader = false;

//   if (loggedInUserType === 'cfa') {
//     const allRoutes = Object.values(CFA_COMMERCE_APP_ROUTES).map(
//       (item) => ({ path: item })
//     );

//     const matches = matchRoutes(allRoutes, location);
//     console.log(matches, '26 26 26');
//     if (!_.isEmpty(matches)) {
//       shouldCommerceAppBeRendered = true;
//     }
//   } else if (loggedInUserType === 'principal') {
//     const allRoutes = Object.values(PRINCIPAL_COMMERCE_APP_ROUTES).map(
//       (item) => ({ path: item })
//     );

//     const matches = matchRoutes(allRoutes, location);

//     if (!_.isEmpty(matches)) {
//       shouldCommerceAppBeRendered = true;
//       withHeader = true;
//     }
//   }
//   const navigate = useNavigate();
//   const selectedPrincipalName = useAppSelector(
//     getSelectedPrincipalAccount
//   ).spaceName;

//   // useEffect(() => {
//   //   useUpdateNavigateMethodsInStore();
//   // }, []);

//   useUpdateNavigateMethodsInStore();

//   return (
//     <>
//       {shouldCommerceAppBeRendered ? (
//         <BaseLayout header={withHeader} component={<CommerceWebAppNew />} />
//       ) : (
//         <Routes>
//           <Route path="/onboarding" element={<InviteLoadingScreen />} />
//           <Route path="/login" element={<LoginScreen />} />
//           <Route path="/otp" element={<OtpScreen />} />
//           <Route path="/addMobile" element={<AddMobileScreen />} />
//           <Route path="/firmDetails" element={<FirmDetailsScreen />} />
//           <Route
//             path="/workspaceSuccess"
//             element={<WorkspaceSuccessScreen />}
//           />

//           <Route element={<RequireAuth />}>
//             <>
//               {/* SETTINGS ROUTES */}
//               <Route
//                 path={'/'}
//                 element={<BaseLayout component={<HomeLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.FIRM_DETAILS}
//                 element={<BaseLayout component={<SettingsLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.CREDENTIALS}
//                 element={<BaseLayout component={<SettingsLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.PAYMENTS}
//                 element={<BaseLayout component={<SettingsLayout />} />}
//               />

//               <Route
//                 path={ ROUTES.NOTIFICATIONS}
//                 element={<BaseLayout component={<SettingsLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.TEAM_INVITES_LIST}
//                 element={
//                   <BaseLayout component={<SentTeamInviteListLayout />} />
//                 }
//               />
//               <Route
//                 path={ ROUTES.IMPORTS}
//                 element={<BaseLayout component={<ImportLayout />} />}
//               />
//               {/* HIERARCHY */}
//               <Route
//                 path={ ROUTES.HIERARCHY_CREATE}
//                 element={<BaseLayout component={<CreateHierarchyLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.HIERARCHY_LIST}
//                 element={<BaseLayout component={<HierarchyListLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.HIERARCHY_GROUP}
//                 element={<BaseLayout component={<HierarchyGroupLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.HIERARCHY_GROUP_CREATE}
//                 element={<BaseLayout component={<CreateGroupsLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.HIERARCHY_SEGMENTATION}
//                 element={
//                   <BaseLayout component={<HierarchySegmentationLayout />} />
//                 }
//               />

//               <Route
//                 path={ ROUTES.HOME_PAGE}
//                 element={<BaseLayout component={<HomeLayout />} />}
//               />
//               <Route
//                 path={ ROUTES.REPORTS_PAGE}
//                 element={<BaseLayout component={<ReportsLayout />} />}
//               />

//               <Route
//                 path={ ROUTES.SELECT_PRINCIPAL_PAGE}
//                 element={
//                   <BaseLayout component={<PrincipalSelectionLayout />} />
//                 }
//               />
//               <Route
//                 path={ ROUTES.COMMERCE_BASE_ROUTE + '/*'}
//                 element={
//                   <BaseLayout header={true} component={<CommerceWebAppNew />} />
//                 }
//               />
//               {shouldCommerceAppBeRendered && (
//                 <Route
//                   path={CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST}
//                   element={
//                     <BaseLayout
//                       header={false}
//                       component={<CommerceWebAppNew />}
//                     />
//                   }
//                 />
//               )}

//               {/* CFA SPECIFIC ROUTES */}
//               <Route
//                 path={CFA_ROUTES.REPORTS_PAGE}
//                 element={
//                   <BaseLayout header={false} component={<ReportsLayout />} />
//                 }
//               />
//               <Route
//                 path="*"
//                 element={<Navigate to={ ROUTES.HOME_PAGE} replace />}
//               />
//             </>
//           </Route>
//         </Routes>
//       )}
//       <OrdersCart />
//     </>
//   );
// };

// const RequireAuth = () => {
//   const isAuthenticated = useAppSelector(getIsAuthenticated);
//   const location = useLocation();

//   if (!isAuthenticated) {
//     return <Navigate to={'/login'} replace state={{ from: location }} />;
//   }

//   return <Outlet />;
// };

// export default AppNavigator;

/* eslint-disable react-hooks/exhaustive-deps */

const AppNavigator: React.FC = () => {
  const loggedInUserType = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();
  const location = useLocation();
  const shouldCommerceAppBeRendered = determineShouldCommerceAppBeRendered(
    loggedInUserType,
    location
  );

  const shouldHeaderBeRendered = determineShouldHeaderBeRendered(
    location,
    loggedInUserType
  );

  const shouldCommunicationAppBeRendered =
    determineShouldCommunicationAppBeRendered(location, loggedInUserType);

  useUpdateNavigateMethodsInStore();

  return (
    <>
     <FavIcon connectedPOD={connectedPOD}/>
      {shouldCommerceAppBeRendered ? (
        <BaseLayout
          header={shouldHeaderBeRendered}
          component={<CommerceWebAppNew />}
        />
      ) : shouldCommunicationAppBeRendered ? (
        <BaseLayout header={false} component={<CommunicationWebAppScreen />} />
      ) : (
        <Routes>
          <Route path="/onboarding" element={<InviteLoadingScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/otp" element={<OtpScreen />} />
          <Route path="/addMobile" element={<AddMobileScreen />} />
          <Route path="/firmDetails" element={<FirmDetailsScreen />} />
          <Route
            path="/workspaceSuccess"
            element={<WorkspaceSuccessScreen />}
          />
          <Route element={<RequireAuth />}>
            {/* SETTINGS ROUTES */}
            <Route
              path="/"
              element={<BaseLayout component={<HomeLayout />} />}
            />
            <Route
              path={ALL_ROUTES.FIRM_DETAILS}
              element={<BaseLayout component={<SettingsLayout />} />}
            />
            <Route
              path={ALL_ROUTES.CREDENTIALS}
              element={<BaseLayout component={<SettingsLayout />} />}
            />
            <Route
              path={ALL_ROUTES.PAYMENTS}
              element={<BaseLayout component={<SettingsLayout />} />}
            />
            <Route
              path={ALL_ROUTES.NOTIFICATIONS}
              element={<BaseLayout component={<SettingsLayout />} />}
            />
            <Route
              path={ALL_ROUTES.TEAM_INVITES_LIST}
              element={<BaseLayout component={<SentTeamInviteListLayout />} />}
            />
            <Route
              path={ALL_ROUTES.IMPORTS}
              element={<BaseLayout component={<ImportLayout />} />}
            />
            {/* HIERARCHY */}
            <Route
              path={ALL_ROUTES.HIERARCHY_CREATE}
              element={<BaseLayout component={<CreateHierarchyLayout />} />}
            />
            <Route
              path={ALL_ROUTES.HIERARCHY_LIST}
              element={<BaseLayout component={<HierarchyListLayout />} />}
            />
            <Route
              path={ALL_ROUTES.HIERARCHY_GROUP}
              element={<BaseLayout component={<HierarchyGroupLayout />} />}
            />
            <Route
              path={ALL_ROUTES.HIERARCHY_GROUP_CREATE}
              element={<BaseLayout component={<CreateGroupsLayout />} />}
            />
            <Route
              path={ALL_ROUTES.HIERARCHY_SEGMENTATION}
              element={
                <BaseLayout component={<HierarchySegmentationLayout />} />
              }
            />
            <Route
              path={ALL_ROUTES.HOME_PAGE}
              element={<BaseLayout component={<HomeLayout />} />}
            />
            <Route
              path={ALL_ROUTES.REPORTS_PAGE}
              element={<BaseLayout component={<ReportsLayout />} />}
            />
            <Route
              path={ALL_ROUTES.SELECT_PRINCIPAL_PAGE}
              element={<BaseLayout component={<PrincipalSelectionLayout />} />}
            />
            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE + '/*'}
              element={
                <BaseLayout
                  header={shouldHeaderBeRendered}
                  component={<CommerceWebAppNew />}
                />
              }
            />
            {shouldCommerceAppBeRendered && (
              <Route
                path={CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST}
                element={
                  <BaseLayout
                    header={false}
                    component={<CommerceWebAppNew />}
                  />
                }
              />
            )}

            <Route
              path={CFA_ROUTES.REPORTS_PAGE}
              element={
                <BaseLayout header={false} component={<ReportsLayout />} />
              }
            />
            <Route
              path="*"
              element={<Navigate to={ALL_ROUTES.HOME_PAGE} replace />}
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

  if (!isAuthenticated) {
    return <Navigate to={'/login'} replace state={{ from: location }} />;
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
      : Object.values(PRINCIPAL_COMMERCE_APP_ROUTES).map((item) => ({
          path: item,
        }));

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

  // FOR CFA AND PRINCIPAL CASE

  // const allRoutes = HEADER_TRUE_PATHS.map((item) => ({
  //   path: item,
  // }));

  // const matches = matchRoutes(allRoutes, location);

  // if (!_.isEmpty(matches)) {
  //   matching = true;
  // }
  // FOR DT CASE
  // if (loggedInUserType === 'distributor') {
  if (location.pathname.split('/').includes('communication')) {
    matching = true;
  }
  // }

  return matching;
}

export default AppNavigator;
