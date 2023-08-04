import React from 'react';
import {
  Route,
  Routes,
  useLocation,
  useNavigate,
  useRoutes,
} from 'react-router-dom';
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
  UploadReturnBatchLookupScreen,
  ManualReturnScreen,
  ReturnsDetailsScreen,
} from '../../screens';
import {
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
} from '@zonofi/shared';

export const AppNavigator = () => {
  return (
    <>
      <Routes>
        {/* 
       
        <Route
          path={ROUTES.PRINCIPAL_UPLOAD_RETURN}
          element={<UploadReturnBatchLookupScreen />}
        />
        */}
        <Route
          path={PHARMA_ROUTES.TRACK_PO_VIEW_DETAILS}
          element={<PoOrderDetailsScreen />}
        />
        <Route
          path={PHARMA_ROUTES.MANUAL_ORDER}
          element={<SearchAndAddProductsScreen />}
        />
      </Routes>
      {useRoutes(
        [
          PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_LIST,
          PHARMA_ROUTES.LEDGERS_LIST,
        ].map((path) => ({ path, element: <LedgerScreen /> }))
      )}

      {useRoutes(
        [
          PHARMA_CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
          PHARMA_ROUTES.PRODUCTS_LIST,
          PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
        ].map((path) => ({ path, element: <ProductsScreen /> }))
      )}
      {useRoutes(
        [
          PHARMA_CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST,
          PHARMA_ROUTES.SCHEMES_LIST,
          PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.SCHEMES_LIST,
        ].map((path) => ({ path, element: <SchemesScreen /> }))
      )}
      {useRoutes(
        [
          PHARMA_CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
          PHARMA_CFA_COMMERCE_APP_ROUTES.MANUAL_ORDER_SELECT_CUSTOMER,
          PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
        ].map((path) => ({
          path,
          element: <CustomersScreen />,
        }))
      )}
      {useRoutes(
        [
          PHARMA_ROUTES.ORDERS_LIST,
          PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
        ].map((path) => ({
          path,
          element: <OrderScreen />,
        }))
      )}
      {useRoutes(
        [PHARMA_CFA_COMMERCE_APP_ROUTES.ORDERS_LIST].map((path) => ({
          path,
          element: <CfaOrderScreen />,
        }))
      )}
      {useRoutes(
        [PHARMA_CFA_COMMERCE_APP_ROUTES.CUSTOMERS_MANUAL_ORDER].map((path) => ({
          path,
          element: <SearchAndAddProductsScreen />,
        }))
      )}
      {useRoutes(
        [
          PHARMA_CFA_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_ORDER,
          PHARMA_ROUTES.UPLOAD_ORDER,
        ].map((path) => ({
          path,
          element: <UploadOrderProductsMappingScreen />,
        }))
      )}
      {useRoutes(
        [
          PHARMA_CFA_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS,
          PHARMA_ROUTES.ORDERS_VIEW_DETAILS,
          PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
        ].map((path) => ({
          path,
          element: <OrderDetailsScreen />,
        }))
      )}
      {useRoutes(
        [PHARMA_CFA_COMMERCE_APP_ROUTES.UPLOAD_ORDER_SELECT_CUSTOMER].map(
          (path) => ({
            path,
            element: <CfaUploadOrderSelectCustomerScreen />,
          })
        )
      )}
      {useRoutes(
        [PHARMA_CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST].map((path) => ({
          path,
          element: <DivisionsScreen />,
        }))
      )}
      {useRoutes(
        [
          PHARMA_ROUTES.RETURNS_LIST,
          PHARMA_CFA_COMMERCE_APP_ROUTES.RETURNS_LIST,
          PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
        ].map((path) => ({
          path,
          element: <ReturnsScreen />,
        }))
      )}
      {useRoutes(
        [
          PHARMA_ROUTES.MANUAL_RETURN,
          PHARMA_CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN,
        ].map((path) => ({
          path,
          element: <ManualReturnScreen />,
        }))
      )}
      {useRoutes(
        [
          PHARMA_ROUTES.RETURNS_VIEW_DETAILS,
          PHARMA_CFA_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS,
          PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS,
        ].map((path) => ({
          path,
          element: <ReturnsDetailsScreen />,
        }))
      )}
    </>
  );
};
