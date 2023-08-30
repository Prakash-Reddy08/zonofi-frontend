import React, { ReactNode, useEffect } from 'react';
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
  PaymentDetailsScreen,
} from '../../screens';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  PERMISSIONS_LIST,
} from '@zonofi/shared';
import { getUserPermissions, useAppSelector } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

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
  const userPermissions = useAppSelector(getUserPermissions);

  const permissionWrapper = (
    permissions: Array<string>,
    Children: React.FC
  ) => {
    const hasPermission =
      userPermissions &&
      permissions.some((item) => userPermissions.includes(item));
    console.log(
      hasPermission,
      'hasPermission',
      userPermissions,
      permissions,
      location.pathname
    );
    if (!_.isEmpty(permissions) && !hasPermission) {
      return <Navigate to={'/admin/home'} replace state={{ from: location }} />;
    }

    return <Children />;
  };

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
          CFA_COMMERCE_APP_ROUTES.LEDGERS_LIST,
          PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.path,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions,
            LedgerScreen
          ),
        }))
      )}

      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_PAYMENT_DETAILS.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_PAYMENT_DETAILS,
          CFA_COMMERCE_APP_ROUTES.LEDGERS_PAYMENT_DETAILS,
        ].map((path) => ({ path, element: <PaymentDetailsScreen /> }))
      )}

      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
            ProductsScreen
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
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.permissions,
            SchemesScreen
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
          CFA_COMMERCE_APP_ROUTES.LEDGERS_CUSTOMERS_LIST,
          PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_CUSTOMER_LIST,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            PERMISSIONS_LIST.CUSTOMERS_LIST.permissions,
            CustomersScreen
          ),
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions,
            OrderScreen
          ),
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.ORDERS_LIST].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions,
            CfaOrderScreen
          ),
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
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.permissions,
            UploadOrderProductsMappingScreen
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
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.permissions,
            OrderDetailsScreen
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
          element: permissionWrapper(
            PERMISSIONS_LIST.DIVISIONS_LIST.permissions,
            DivisionScreen
          ),
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.path,
          CFA_COMMERCE_APP_ROUTES.RETURNS_LIST,
          PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.permissions,
            ReturnsScreen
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
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_VIEW_DETAILS.permissions,
            ReturnDetailScreen
          ),
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_RETURN.path,
          CFA_COMMERCE_APP_ROUTES.UPLOAD_RETURN,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_RETURN.permissions,
            UploadReturnBatchLookupScreen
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
