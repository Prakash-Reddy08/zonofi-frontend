/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import {
  Route,
  Routes,
  useNavigate,
  Navigate,
  useLocation,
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
import { PHARMA_CUSTOMER_ROUTES } from '@zonofi/shared';
import AuthRoutes from './authRoutes';
import PharmaBaseLayout from './pharmaBaseLayout';

import { OrdersCart } from '@zonofi/commerce-masters-stack';

// import Home from './components/Home';
// import Login from './components/Login';
// import Dashboard from './components/Dashboard';
// import NotFound from './components/NotFound';

const PharmaRoutes: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const navigate = useNavigate();

  //   const PrivateRoute: React.FC<{ component: React.ComponentType }> = ({
  //     component: Component,
  //     ...rest
  //   }) => (
  //     <Route
  //       {...rest}
  //         render={(props) =>
  //           isAuthenticated ? <Component {...props} /> : <Redirect to="/login" />
  //         }
  //     />
  //   );

  useEffect(() => {
    if (isAuthenticated) {
      navigate(PHARMA_CUSTOMER_ROUTES.HOME_PAGE);
    }
  }, [isAuthenticated]);
  const location = useLocation();
  console.log(location.pathname, 'path in seller navigation');

  return (
    <>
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
              path={PHARMA_CUSTOMER_ROUTES.TEAM_INVITES_LIST}
              element={
                <PharmaBaseLayout component={<SentTeamInviteListLayout />} />
              }
            />
            <Route
              path={PHARMA_CUSTOMER_ROUTES.IMPORTS}
              element={<PharmaBaseLayout component={<ImportLayout />} />}
            />
            {/* HIERARCHY */}
            <Route
              path={PHARMA_CUSTOMER_ROUTES.HIERARCHY_CREATE}
              element={
                <PharmaBaseLayout component={<CreateHierarchyLayout />} />
              }
            />
            <Route
              path={PHARMA_CUSTOMER_ROUTES.HIERARCHY_LIST}
              element={<PharmaBaseLayout component={<HierarchyListLayout />} />}
            />
            <Route
              path={PHARMA_CUSTOMER_ROUTES.HIERARCHY_GROUP}
              element={
                <PharmaBaseLayout component={<HierarchyGroupLayout />} />
              }
            />
            <Route
              path={PHARMA_CUSTOMER_ROUTES.HIERARCHY_GROUP_CREATE}
              element={<PharmaBaseLayout component={<CreateGroupsLayout />} />}
            />
            <Route
              path={PHARMA_CUSTOMER_ROUTES.HIERARCHY_SEGMENTATION}
              element={
                <PharmaBaseLayout component={<HierarchySegmentationLayout />} />
              }
            />

            <Route
              path={PHARMA_CUSTOMER_ROUTES.HOME_PAGE}
              element={<PharmaBaseLayout component={<HomeLayout />} />}
            />
            <Route
              path={PHARMA_CUSTOMER_ROUTES.REPORTS_PAGE}
              element={<PharmaBaseLayout component={<ReportsLayout />} />}
            />
            <Route
              path={PHARMA_CUSTOMER_ROUTES.SELECT_PRINCIPAL_PAGE}
              element={
                <PharmaBaseLayout component={<PrincipalSelectionLayout />} />
              }
            />
            <Route
              path={PHARMA_CUSTOMER_ROUTES.COMMERCE_BASE_ROUTE + '/*'}
              element={
                <PharmaBaseLayout
                  header={true}
                  component={<CommerceWebAppNew />}
                />
              }
            />
            {/* <Route
              path={PHARMA_CUSTOMER_ROUTES.COMMUNICATION_CHANNELS}
              element={
                <PharmaBaseLayout component={<CommunicationWebAppScreen />} />
              }
            /> */}

            <Route
              path="/"
              element={<Navigate to={PHARMA_CUSTOMER_ROUTES.HOME_PAGE} />}
            />
          </>
        )}
      </Routes>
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
