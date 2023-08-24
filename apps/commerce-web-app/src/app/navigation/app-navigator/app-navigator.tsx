import React, { useEffect } from 'react';
import {
  Navigate,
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
  ALL_ROUTES,
} from '@zonofi/shared';
import { getUserPermissions, useAppSelector } from '@zonofi/seller-rtk-store';

export const AppNavigator = () => {
  const location = useLocation();

  const PermissionWrapper = ({ children, permissions }) => {
    const userPermissions = useAppSelector(getUserPermissions);
    const hasPermission = permissions.some((item) =>
      userPermissions.includes(item)
    );
    console.log(
      hasPermission,
      'hasPermission',
      userPermissions,
      permissions,
      location.pathname
    );
    if (!hasPermission) {
      return <Navigate to={'/admin/home'} replace state={{ from: location }} />;
    }

    return children;
  };

  useEffect(() => {
    console.log(location.pathname, 'location.pathname', location);
  }, [location]);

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
        ].map((path) => ({
          path,
          element: (
            <PermissionWrapper
              permissions={
                CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions
              }
              children={<LedgerScreen />}
            />
          ),
        }))
      )}

      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
        ].map((path) => ({
          path,
          element: (
            <PermissionWrapper
              permissions={
                CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions
              }
              children={<ProductsScreen />}
            />
          ),
        }))
      )}
      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.SCHEMES_LIST,
        ].map((path) => ({
          path,
          element: (
            <PermissionWrapper
              permissions={
                CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.permissions
              }
              children={<SchemesScreen />}
            />
          ),
        }))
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
          element: (
            <PermissionWrapper
              permissions={
                // CUSTOMER_COMMERCE_APP_ROUTES.CUSTOMER.permissions
                []
              }
              children={<CustomersScreen />}
            />
          ),
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
        ].map((path) => ({
          path,
          element: (
            <PermissionWrapper
              permissions={CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions}
              children={<OrderScreen />}
            />
          ),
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
          element: (
            <PermissionWrapper
              permissions={
                CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.permissions
              }
              children={<UploadOrderProductsMappingScreen />}
            />
          ),
        }))
      )}
      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS,
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS,
        ].map((path) => ({
          path,
          element: (
            <PermissionWrapper
              permissions={
                CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.permissions
              }
              children={<OrderDetailsScreen />}
            />
          ),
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
          element: (
            <PermissionWrapper
              permissions={
                CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.permissions
              }
              children={<ReturnsScreen />}
            />
          ),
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
          element: (
            <PermissionWrapper
              permissions={
                CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS.permissions
              }
              children={<ReturnDetailScreen />}
            />
          ),
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_RETURN.path,
          CFA_COMMERCE_APP_ROUTES.UPLOAD_RETURN,
        ].map((path) => ({
          path,
          element: (
            <PermissionWrapper
              permissions={
                CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_RETURN.permissions
              }
              children={<UploadReturnBatchLookupScreen />}
            />
          ),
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
