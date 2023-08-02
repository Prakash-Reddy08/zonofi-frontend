/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import {
  Route,
  Routes,
  useNavigate,
  Navigate,
  useLocation,
  matchRoutes,
  Outlet,
} from 'react-router-dom';
import {
  LoginScreen,
  OtpScreen,
  HomeLayout,
  ReportsLayout,
  CommerceWebAppNew,
  PrincipalSelectionLayout,
  CommunicationWebAppScreen,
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
} from '../../screens';
import {
  dispatch,
  getIsAuthenticated,
  getSelectedPrincipalAccount,
  updateNavigateToSomething,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_CFA_ROUTES,
  PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
  PHARMA_ROUTES_VARIABLES,
} from '@zonofi/shared';
import BaseLayout from './baseLayout';

import { OrdersCart } from '@zonofi/commerce-masters-stack';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import _ from 'lodash';

const AppNavigator: React.FC = () => {
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();
  console.log(loggedInUserType, location, 'pharmaRoutes 26');
  let shouldCommerceAppBeRendered = false;
  let withHeader = false;

  if (loggedInUserType === 'cfa') {
    const allRoutes = Object.values(PHARMA_CFA_COMMERCE_APP_ROUTES).map(
      (item) => ({ path: item })
    );

    const matches = matchRoutes(allRoutes, location);
    console.log(matches, '26 26 26');
    if (!_.isEmpty(matches)) {
      shouldCommerceAppBeRendered = true;
    }
  } else if (loggedInUserType === 'principal') {
    const allRoutes = Object.values(PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES).map(
      (item) => ({ path: item })
    );

    const matches = matchRoutes(allRoutes, location);

    if (!_.isEmpty(matches)) {
      shouldCommerceAppBeRendered = true;
      withHeader = true;
    }
  }
  const navigate = useNavigate();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  useEffect(() => {
    const navigateFunction = () =>
      navigate(
        PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
          PHARMA_ROUTES.ORDERS_LIST
      );
    dispatch(updateNavigateToSomething(navigateFunction));
  }, []);

  return (
    <>
      {shouldCommerceAppBeRendered ? (
        <BaseLayout header={withHeader} component={<CommerceWebAppNew />} />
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
            <>
              {/* SETTINGS ROUTES */}
              <Route
                path={'/'}
                element={<BaseLayout component={<HomeLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.FIRM_DETAILS}
                element={<BaseLayout component={<SettingsLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.CREDENTIALS}
                element={<BaseLayout component={<SettingsLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.PAYMENTS}
                element={<BaseLayout component={<SettingsLayout />} />}
              />

              <Route
                path={PHARMA_ROUTES.NOTIFICATIONS}
                element={<BaseLayout component={<SettingsLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.TEAM_INVITES_LIST}
                element={
                  <BaseLayout component={<SentTeamInviteListLayout />} />
                }
              />
              <Route
                path={PHARMA_ROUTES.IMPORTS}
                element={<BaseLayout component={<ImportLayout />} />}
              />
              {/* HIERARCHY */}
              <Route
                path={PHARMA_ROUTES.HIERARCHY_CREATE}
                element={<BaseLayout component={<CreateHierarchyLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.HIERARCHY_LIST}
                element={<BaseLayout component={<HierarchyListLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.HIERARCHY_GROUP}
                element={<BaseLayout component={<HierarchyGroupLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.HIERARCHY_GROUP_CREATE}
                element={<BaseLayout component={<CreateGroupsLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.HIERARCHY_SEGMENTATION}
                element={
                  <BaseLayout component={<HierarchySegmentationLayout />} />
                }
              />

              <Route
                path={PHARMA_ROUTES.HOME_PAGE}
                element={<BaseLayout component={<HomeLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.REPORTS_PAGE}
                element={<BaseLayout component={<ReportsLayout />} />}
              />

              <Route
                path={PHARMA_ROUTES.SELECT_PRINCIPAL_PAGE}
                element={
                  <BaseLayout component={<PrincipalSelectionLayout />} />
                }
              />
              <Route
                path={PHARMA_ROUTES.COMMERCE_BASE_ROUTE + '/*'}
                element={
                  <BaseLayout header={true} component={<CommerceWebAppNew />} />
                }
              />
              {shouldCommerceAppBeRendered && (
                <Route
                  path={PHARMA_CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST}
                  element={
                    <BaseLayout
                      header={false}
                      component={<CommerceWebAppNew />}
                    />
                  }
                />
              )}

              {/* CFA SPECIFIC ROUTES */}
              <Route
                path={PHARMA_CFA_ROUTES.REPORTS_PAGE}
                element={
                  <BaseLayout header={false} component={<ReportsLayout />} />
                }
              />

              <Route
                path="/"
                element={<Navigate to={PHARMA_ROUTES.HOME_PAGE} />}
              />
            </>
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
    return <Navigate to={'/login'} state={{ from: location }} />;
  }

  return <Outlet />;
};

export default AppNavigator;
