/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import {
  Route,
  Routes,
  useNavigate,
  Navigate,
  useLocation,
  matchRoutes,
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
} from '../../screens';
import { getIsAuthenticated, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_CFA_ROUTES,
  PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
} from '@zonofi/shared';
import PharmaBaseLayout from './pharmaBaseLayout';

import { OrdersCart } from '@zonofi/commerce-masters-stack';
import CommonRoutes from './commonRoutes';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import _ from 'lodash';

const PharmaRoutes: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(PHARMA_ROUTES.HOME_PAGE);
    }
  }, [isAuthenticated]);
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

  return (
    <>
      {shouldCommerceAppBeRendered ? (
        <PharmaBaseLayout
          header={withHeader}
          component={<CommerceWebAppNew />}
        />
      ) : (
        <Routes>
          {!isAuthenticated ? (
            <>
              <Route path="/onboarding" element={<InviteLoadingScreen />} />
              <Route path="/login" element={<LoginScreen />} />
              <Route path="/otp" element={<OtpScreen />} />
              <Route path="/addMobile" element={<AddMobileScreen />} />
              <Route path="/firmDetails" element={<FirmDetailsScreen />} />
              <Route
                path="/workspaceSuccess"
                element={<WorkspaceSuccessScreen />}
              />
            </>
          ) : (
            <>
              {/* SETTINGS ROUTES */}
              <Route
                path={PHARMA_ROUTES.TEAM_INVITES_LIST}
                element={
                  <PharmaBaseLayout component={<SentTeamInviteListLayout />} />
                }
              />
              <Route
                path={PHARMA_ROUTES.IMPORTS}
                element={<PharmaBaseLayout component={<ImportLayout />} />}
              />
              {/* HIERARCHY */}
              <Route
                path={PHARMA_ROUTES.HIERARCHY_CREATE}
                element={
                  <PharmaBaseLayout component={<CreateHierarchyLayout />} />
                }
              />
              <Route
                path={PHARMA_ROUTES.HIERARCHY_LIST}
                element={
                  <PharmaBaseLayout component={<HierarchyListLayout />} />
                }
              />
              <Route
                path={PHARMA_ROUTES.HIERARCHY_GROUP}
                element={
                  <PharmaBaseLayout component={<HierarchyGroupLayout />} />
                }
              />
              <Route
                path={PHARMA_ROUTES.HIERARCHY_GROUP_CREATE}
                element={
                  <PharmaBaseLayout component={<CreateGroupsLayout />} />
                }
              />
              <Route
                path={PHARMA_ROUTES.HIERARCHY_SEGMENTATION}
                element={
                  <PharmaBaseLayout
                    component={<HierarchySegmentationLayout />}
                  />
                }
              />

              <Route
                path={PHARMA_ROUTES.HOME_PAGE}
                element={<PharmaBaseLayout component={<HomeLayout />} />}
              />
              <Route
                path={PHARMA_ROUTES.REPORTS_PAGE}
                element={<PharmaBaseLayout component={<ReportsLayout />} />}
              />

              <Route
                path={PHARMA_ROUTES.SELECT_PRINCIPAL_PAGE}
                element={
                  <PharmaBaseLayout component={<PrincipalSelectionLayout />} />
                }
              />
              <Route
                path={PHARMA_ROUTES.COMMERCE_BASE_ROUTE + '/*'}
                element={
                  <PharmaBaseLayout
                    header={true}
                    component={<CommerceWebAppNew />}
                  />
                }
              />
              {shouldCommerceAppBeRendered && (
                <Route
                  path={PHARMA_CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST}
                  element={
                    <PharmaBaseLayout
                      header={false}
                      component={<CommerceWebAppNew />}
                    />
                  }
                />
              )}
              {/* <Route
              path={PHARMA_ROUTES.COMMUNICATION_CHANNELS}
              element={
                <PharmaBaseLayout component={<CommunicationWebAppScreen />} />
              }
            /> */}

              {/* CFA SPECIFIC ROUTES */}
              <Route
                path={PHARMA_CFA_ROUTES.REPORTS_PAGE}
                element={
                  <PharmaBaseLayout
                    header={false}
                    component={<ReportsLayout />}
                  />
                }
              />

              <Route
                path="/"
                element={<Navigate to={PHARMA_ROUTES.HOME_PAGE} />}
              />
            </>
          )}
        </Routes>
      )}
      <OrdersCart />
    </>

    // <Routes>
    //       {!isAuthenticated &&
    //           <AuthRoutes />}
    //   {isAuthenticated && <Route path="/home" element={<HomeLayout />} />}
    // </Routes>
    // </Router>
  );
};

export default PharmaRoutes;
