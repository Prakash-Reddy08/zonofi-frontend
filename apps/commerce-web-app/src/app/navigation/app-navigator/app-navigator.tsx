import React from 'react';
import { Route, Routes, useRoutes } from 'react-router-dom';
import {
  OrderScreen,
  OrderDetailsScreen,
  SchemesScreen,
  LedgerScreen,
  ProductsScreen,
  DivisionsScreen,
  PoOrderDetailsScreen,
  UploadOrderProductsMappingScreen,
  CustomersScreen,
  CfaOrderScreen,
  SearchAndAddProductsScreen,
  CfaUploadOrderSelectCustomerScreen,
  ReturnsScreen,
  CfaScreen,
  ConfigCustomersScreen,
  ReturnDetailScreen,
  UploadReturnBatchLookupScreen,
  WorkspaceScreen,
  CustomersGroupsScreen,
  DivisionScreen,
} from '../../screens';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const AppNavigator = () => {
  return (
    <>
      <Routes>
        <Route
          path={CUSTOMER_COMMERCE_APP_ROUTES.TRACK_PO_VIEW_DETAILS.path}
          element={<PoOrderDetailsScreen />}
        />
        <Route
          path={CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.path}
          element={<SearchAndAddProductsScreen />}
        />
      </Routes>
      {useRoutes(
        [
          PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.path,
        ].map((path) => ({ path, element: <LedgerScreen /> }))
      )}

      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
        ].map((path) => ({ path, element: <ProductsScreen /> }))
      )}
      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.SCHEMES_LIST,
        ].map((path) => ({ path, element: <SchemesScreen /> }))
      )}
      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
          CFA_COMMERCE_APP_ROUTES.MANUAL_ORDER_SELECT_CUSTOMER,
          PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
          CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN_SELECT_CUSTOMER,
          CFA_COMMERCE_APP_ROUTES.UPLOAD_RETURN_SELECT_CUSTOMER,
        ].map((path) => ({
          path,
          element: <CustomersScreen />,
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
        ].map((path) => ({
          path,
          element: <OrderScreen />,
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.ORDERS_LIST].map((path) => ({
          path,
          element: <CfaOrderScreen />,
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.CUSTOMERS_MANUAL_ORDER].map((path) => ({
          path,
          element: <SearchAndAddProductsScreen />,
        }))
      )}
      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_ORDER,
          CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.path,
        ].map((path) => ({
          path,
          element: <UploadOrderProductsMappingScreen />,
        }))
      )}
      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS,
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS,
        ].map((path) => ({
          path,
          element: <OrderDetailsScreen />,
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.UPLOAD_ORDER_SELECT_CUSTOMER].map((path) => ({
          path,
          element: <CfaUploadOrderSelectCustomerScreen />,
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST].map((path) => ({
          path,
          element: <DivisionScreen />,
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.path,
          CFA_COMMERCE_APP_ROUTES.RETURNS_LIST,
          PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
        ].map((path) => ({
          path,
          element: <ReturnsScreen />,
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_RETURN.path,
          CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN,
          CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS.path,
          CFA_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS,
          PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS,
        ].map((path) => ({
          path,
          element: <ReturnDetailScreen />,
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_RETURN.path,
          CFA_COMMERCE_APP_ROUTES.UPLOAD_RETURN,
        ].map((path) => ({
          path,
          element: <UploadReturnBatchLookupScreen />,
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.CFA_SETTINGS].map((path) => ({
          path,
          element: <CfaScreen />,
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_SETTINGS].map((path) => ({
          path,
          element: <DivisionScreen />,
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS].map((path) => ({
          path,
          element: <ConfigCustomersScreen />,
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.WORKSPACE_SETTINGS].map((path) => ({
          path,
          element: <WorkspaceScreen />,
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_GROUP_SETTINGS].map((path) => ({
          path,
          element: <CustomersGroupsScreen />,
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_CONFIGURATION_SETTINGS].map(
          (path) => ({
            path,
            element: <DivisionsScreen />,
          })
        )
      )}
    </>
  );
};
