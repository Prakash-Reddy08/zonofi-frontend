/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react';
import {
  Route,
  Routes,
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
  CommerceWebApp,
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
  DaybookLayout,
  DaybookViewAllLayout,
  DaybookCollectionSummary,
  DaybookCustomerLedgerSummary,
  DaybookOutStandingByRoute,
  DaybookOutStandingTeamMemberSummary,
  DaybookTeamMemberOutstanding,
  DaybookViewAllCollection,
  DaybookViewAllDueByCustomer,
  DaybookViewAllDueByRoute,
  CommunicationWebAppScreen,
  OrdersAppWebView,
  ChequeBookPartyListLayout,
  CustomerAccountLayout,
  CustomerTransactionLayout,
  CustomerInvoiceLayout,
  CustomerLedgerLayout,
  CustomerProfileLayout,
  ZonoMoneyCustomersLayout,
  InvoiceDetailsLayout,
  InvoiceLayout,
  PaymentsLayout,
  PaymentsDetailsLayout,
  PaymentsRecordsLayout,
  ReceivingPaymentsDetailsLayout,
  ReceivingPaymentsLayout,
  RecordReceivingPaymentsLayout,
  SettlementHomeLayout,
  ClaimsAppWebView,
  LoginLayout,
} from '../../screens';
import { getIsAuthenticated, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  CFA_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  getZonoMoneyRoute,
  PRINCIPAL_ROUTES,
} from '@zonofi/shared';
import BaseLayout from './baseLayout';

import { OrdersCart } from '@zonofi/commerce-masters-stack';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import { useUpdateNavigateMethodsInStore } from './update-navigate-methods-in-store';
import { HEADER_TRUE_PATHS } from './header-true-paths';
import { FavIcon } from '../../favIcon';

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

  const shouldSettingsHeaderBeRendered =
    determineShouldSettingsHeaderBeRendered(location, loggedInUserType);

  useUpdateNavigateMethodsInStore();

  const isPharma = useGetConnectedPOD() === 'pharmConnect';

  return isPharma ? (
    <>
      <FavIcon connectedPOD={connectedPOD} />
      {shouldCommerceAppBeRendered ? (
        <BaseLayout
          header={shouldHeaderBeRendered && !shouldSettingsHeaderBeRendered}
          settingsHeader={shouldSettingsHeaderBeRendered}
          configSettingsHeader={[
            PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS,
            PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_GROUP_SETTINGS,
            PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_CONFIGURATION_SETTINGS,
            PRINCIPAL_COMMERCE_APP_ROUTES.WORKSPACE_SETTINGS,
          ].includes(location.pathname)}
          component={<CommerceWebApp />}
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
            {/* {isPharma && ( */}
            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE + '/*'}
              element={
                <BaseLayout
                  header={shouldHeaderBeRendered}
                  component={<CommerceWebApp />}
                />
              }
            />
            {/* )} */}
            {shouldCommerceAppBeRendered && (
              <Route
                path={CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST}
                element={
                  <BaseLayout header={false} component={<CommerceWebApp />} />
                }
              />
            )}
            {/* ZONO MONEY */}
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.DAYBOOK_DETAILS
              )}
              element={
                <BaseLayout header={false} component={<DaybookLayout />} />
              }
            />
            {[ALL_ROUTES.COLLECTION, ALL_ROUTES.DUE, ALL_ROUTES.DEPOSITED].map(
              (path) => (
                <Route
                  path={getZonoMoneyRoute(ALL_ROUTES.DAYBOOK_BASE_ROUTE, path)}
                  element={
                    <BaseLayout
                      header={false}
                      component={<DaybookViewAllLayout />}
                    />
                  }
                />
              )
            )}
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.TEAM_COLLECTION
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookViewAllCollection />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.TEAM_COLLECTION_SUMMARY
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookCollectionSummary />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.TEAM_MEMBER_OUTSTANDING_SUMMARY
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookOutStandingTeamMemberSummary />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.DUE_BY_CUSTOMER
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookViewAllDueByCustomer />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.DUE_BY_ROUTE
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookViewAllDueByRoute />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_LEDGER_SUMMARY
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookCustomerLedgerSummary />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.OUTSTANDING_BY_ROUTE
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookOutStandingByRoute />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.OUTSTANDING_BY_TEAM_MEMBER
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookTeamMemberOutstanding />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_LIST
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<ZonoMoneyCustomersLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_PROFILE
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerProfileLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_LEDGER
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerLedgerLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_INVOICE
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerInvoiceLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_TRANSACTION
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerTransactionLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_ACCOUNT_DETAILS
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerAccountLayout />}
                />
              }
            />
            {[
              ALL_ROUTES.ALL_INVOICES,
              ALL_ROUTES.OVERDUE_INVOICES,
              ALL_ROUTES.UNPAID_INVOICES,
              ALL_ROUTES.PAID_INVOICES,
            ].map((path) => (
              <Route
                path={getZonoMoneyRoute(ALL_ROUTES.INVOICE_BASE_ROUTE, path)}
                element={
                  <BaseLayout header={false} component={<InvoiceLayout />} />
                }
              />
            ))}
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.INVOICE_BASE_ROUTE,
                ALL_ROUTES.INVOICE_DETAILS
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<InvoiceDetailsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.TRANSACTIONS)}
              element={
                <BaseLayout header={false} component={<PaymentsLayout />} />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.RECEIVING_PAYMENTS)}
              element={
                <BaseLayout
                  header={false}
                  component={<ReceivingPaymentsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.SETTLEMENTS)}
              element={
                <BaseLayout
                  header={false}
                  component={<SettlementHomeLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.RECORD_RECEIVING_PAYMENTS)}
              element={
                <BaseLayout
                  header={false}
                  component={<RecordReceivingPaymentsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.RECEIVING_PAYMENT_DETAILS)}
              element={
                <BaseLayout
                  header={false}
                  component={<ReceivingPaymentsDetailsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.RECORD_PAYMENT)}
              element={
                <BaseLayout
                  header={false}
                  component={<PaymentsRecordsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.PAYMENT_DETAILS)}
              element={
                <BaseLayout
                  header={false}
                  component={<PaymentsDetailsLayout />}
                />
              }
            />

            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE + ALL_ROUTES.CLAIMS_LIST}
              element={
                <BaseLayout header={true} component={<ClaimsAppWebView />} />
              }
            />

            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE + ALL_ROUTES.CHEQUE_BOOK}
              element={
                <BaseLayout
                  header={true}
                  component={<ChequeBookPartyListLayout />}
                />
              }
            />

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
  ) : (
    <>
      <FavIcon connectedPOD={connectedPOD} />
      {shouldCommerceAppBeRendered ? (
        <BaseLayout
          header={shouldHeaderBeRendered}
          component={<CommerceWebApp />}
        />
      ) : shouldCommunicationAppBeRendered ? (
        <BaseLayout header={false} component={<CommunicationWebAppScreen />} />
      ) : (
        <Routes>
          <Route path="/onboarding" element={<InviteLoadingScreen />} />
          <Route path="/login" element={<LoginLayout />} />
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
            {/* {isPharma && ( */}
            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE + '/*'}
              element={
                <BaseLayout
                  header={shouldHeaderBeRendered}
                  component={<CommerceWebApp />}
                />
              }
            />
            {/* )} */}
            {shouldCommerceAppBeRendered && (
              <Route
                path={CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST}
                element={
                  <BaseLayout header={false} component={<CommerceWebApp />} />
                }
              />
            )}
            {/* ZONO MONEY */}
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.DAYBOOK_DETAILS
              )}
              element={
                <BaseLayout header={false} component={<DaybookLayout />} />
              }
            />
            {[ALL_ROUTES.COLLECTION, ALL_ROUTES.DUE, ALL_ROUTES.DEPOSITED].map(
              (path) => (
                <Route
                  path={getZonoMoneyRoute(ALL_ROUTES.DAYBOOK_BASE_ROUTE, path)}
                  element={
                    <BaseLayout
                      header={false}
                      component={<DaybookViewAllLayout />}
                    />
                  }
                />
              )
            )}
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.TEAM_COLLECTION
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookViewAllCollection />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.TEAM_COLLECTION_SUMMARY
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookCollectionSummary />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.TEAM_MEMBER_OUTSTANDING_SUMMARY
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookOutStandingTeamMemberSummary />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.DUE_BY_CUSTOMER
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookViewAllDueByCustomer />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.DUE_BY_ROUTE
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookViewAllDueByRoute />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_LEDGER_SUMMARY
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookCustomerLedgerSummary />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.OUTSTANDING_BY_ROUTE
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookOutStandingByRoute />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.DAYBOOK_BASE_ROUTE,
                ALL_ROUTES.OUTSTANDING_BY_TEAM_MEMBER
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<DaybookTeamMemberOutstanding />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_LIST
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<ZonoMoneyCustomersLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_PROFILE
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerProfileLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_LEDGER
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerLedgerLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_INVOICE
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerInvoiceLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_TRANSACTION
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerTransactionLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.CUSTOMER_BASE_ROUTE,
                ALL_ROUTES.CUSTOMER_ACCOUNT_DETAILS
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<CustomerAccountLayout />}
                />
              }
            />
            {[
              ALL_ROUTES.ALL_INVOICES,
              ALL_ROUTES.OVERDUE_INVOICES,
              ALL_ROUTES.UNPAID_INVOICES,
              ALL_ROUTES.PAID_INVOICES,
            ].map((path) => (
              <Route
                path={getZonoMoneyRoute(ALL_ROUTES.INVOICE_BASE_ROUTE, path)}
                element={
                  <BaseLayout header={false} component={<InvoiceLayout />} />
                }
              />
            ))}
            <Route
              path={getZonoMoneyRoute(
                ALL_ROUTES.INVOICE_BASE_ROUTE,
                ALL_ROUTES.INVOICE_DETAILS
              )}
              element={
                <BaseLayout
                  header={false}
                  component={<InvoiceDetailsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.TRANSACTIONS)}
              element={
                <BaseLayout header={false} component={<PaymentsLayout />} />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.RECEIVING_PAYMENTS)}
              element={
                <BaseLayout
                  header={false}
                  component={<ReceivingPaymentsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.SETTLEMENTS)}
              element={
                <BaseLayout
                  header={false}
                  component={<SettlementHomeLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.RECORD_RECEIVING_PAYMENTS)}
              element={
                <BaseLayout
                  header={false}
                  component={<RecordReceivingPaymentsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.RECEIVING_PAYMENT_DETAILS)}
              element={
                <BaseLayout
                  header={false}
                  component={<ReceivingPaymentsDetailsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.RECORD_PAYMENT)}
              element={
                <BaseLayout
                  header={false}
                  component={<PaymentsRecordsLayout />}
                />
              }
            />
            <Route
              path={getZonoMoneyRoute(ALL_ROUTES.PAYMENT_DETAILS)}
              element={
                <BaseLayout
                  header={false}
                  component={<PaymentsDetailsLayout />}
                />
              }
            />

            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE + ALL_ROUTES.ORDERS_LIST}
              element={
                <BaseLayout
                  header={true}
                  component={
                    isPharma ? <CommerceWebApp /> : <OrdersAppWebView />
                  }
                />
              }
            />

            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE + ALL_ROUTES.CLAIMS_LIST}
              element={
                <BaseLayout header={true} component={<ClaimsAppWebView />} />
              }
            />

            <Route
              path={ALL_ROUTES.COMMERCE_BASE_ROUTE + ALL_ROUTES.CHEQUE_BOOK}
              element={
                <BaseLayout
                  header={true}
                  component={<ChequeBookPartyListLayout />}
                />
              }
            />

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

export default AppNavigator;
