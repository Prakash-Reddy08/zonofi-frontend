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
  ManualReturnScreen,
  ReturnsDetailsScreen,
} from '../../screens';
import {
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
} from '@zonofi/shared';
import { getSelectedPrincipal, useAppSelector } from '@zonofi/seller-rtk-store';

export const AppNavigator = () => {
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location.pathname, ' location in commerce app navigator');
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  // useEffect(() => {
  //   selectedPrincipal.spaceName &&
  //     navigate(
  //       PHARMA_ROUTES_VARIABLES.LEDGERS_LIST(
  //         selectedPrincipal.spaceName
  //       )
  //     );
  // }, [navigate, selectedPrincipal.spaceName]);
  return (
    // <BrowserRouter>
    <>
      {/* <LoadingScreen /> */}
      <Routes>
        {/* <Route path={ROUTES.PRINCIPAL_ORDER_LIST} element={<OrderScreen />} />
        <Route
          path={ROUTES.PRINCIPAL_ORDER_CREATE_ORDER_MAPPING}
          element={<UploadOrderProductsMappingScreen />}
        />
        <Route
          path={ROUTES.CFA_CREATE_ORDER_MAPPING}
          element={<UploadOrderProductsMappingScreen />}
        />
        <Route
          path={ROUTES.CFA_CREATE_ORDER_SELECT_CUSTOMER}
          element={<CfaUploadOrderSelectCustomerScreen />}
        />
        <Route path={ROUTES.CFA_ORDER_LIST} element={<CfaOrderScreen />} />
        <Route path={ROUTES.SALES_ORDER_LIST} element={<OrderScreen />} />
        <Route
          path={ROUTES.PRINCIPAL_ORDER_DETAILS_SCREEN}
          element={<OrderDetailsScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_RETURNS_SCREEN}
          element={<ReturnsScreen />}
        />
        <Route
          path={ROUTES.MANUAL_RETURN_SCREEN}
          element={<ManualReturnScreen />}
        />
        <Route
          path={ROUTES.SALES_RETURN_LIST}
          element={<ReturnsScreen />}
        />
        <Route
          path={ROUTES.SALES_RETURN_DETAILS_SCREEN}
          element={<ReturnsDetailsScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_RETURNS_DETAILS_SCREEN}
          element={<ReturnsDetailsScreen />}
        />
        <Route
          path={ROUTES.CFA_ORDER_DETAILS_SCREEN}
          element={<OrderDetailsScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_PO_ORDER_DETAILS_SCREEN}
          element={<PoOrderDetailsScreen />}
        />
        <Route
          path={ROUTES.SALES_ORDER_DETAILS_SCREEN}
          element={<OrderDetailsScreen />}
        />
        <Route
          path={ROUTES.COMMUNICATION_ORDER_DETAILS}
          element={<OrderDetailsScreen />}
        />
        <Route
          path={ROUTES.EMPTY_ORDERS_SCREEN}
          element={<EmptyOrderScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_SCHEMES_SCREEN}
          element={<SchemesScreen />}
        />
        <Route path={ROUTES.SALES_SCHEMES_SCREEN} element={<SchemesScreen />} />
        <Route
          path={ROUTES.CREATE_SCHEMES_SCREEN}
          element={<CreateSchemesScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_LEDGER_SCREEN}
          element={<LedgerScreen />}
        />
        <Route path={ROUTES.SALES_LEDGER_SCREEN} element={<LedgerScreen />} />
        <Route path={ROUTES.CFA_LEDGER_SCREEN} element={<LedgerScreen />} />
        <Route
          path={ROUTES.PRINCIPAL_LEDGER_PAYMENT_DETAILS_SCREEN}
          element={<PaymentDetailsScreen />}
        />
        <Route
          path={ROUTES.SALES_LEDGER_PAYMENT_DETAILS_SCREEN}
          element={<PaymentDetailsScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_PRODUCTS_SCREEN}
          element={<ProductsScreen />}
        />
        <Route
          path={ROUTES.SALES_PRODUCTS_SCREEN}
          element={<ProductsScreen />}
        />
        <Route path={ROUTES.CFA_PRODUCTS_SCREEN} element={<ProductsScreen />} />
        <Route path={ROUTES.CFA_SCHEMES_SCREEN} element={<SchemesScreen />} />
        <Route
          path={ROUTES.CFA_DIVISIONS_SCREEN}
          element={<DivisionScreen />}
        />

        <Route path={ROUTES.CFA_SCREEN} element={<CfaScreen />} />
        <Route path={ROUTES.DIVISIONS_SCREEN} element={<DivisionScreen />} />
        <Route path={ROUTES.CFA_RETURNS_LIST} element={<ReturnsScreen />} />
        <Route path={ROUTES.CFA_RETURNS_DETAILS_SCREEN} element={<ReturnsDetailsScreen />} />
        <Route
          path={ROUTES.CONFIG_SETTINGS_DIVISIONS_SCREEN}
          element={<DivisionsScreen />}
        />
        <Route
          path={ROUTES.CONFIG_SETTINGS_WORKSSPACE_SCREEN}
          element={<WorkspaceScreen />}
        />
        <Route
          path={ROUTES.CONFIG_SETTINGS_CUSTOMERS_SCREEN}
          element={<ConfigCustomersScreen />}
        />
        <Route
          path={ROUTES.CONFIG_SETTINGS_CUSTOMERS_GROUPS_SCREEN}
          element={<CustomersGroupsScreen />}
        />
        <Route path={ROUTES.CUSTOMERS_SCREEN} element={<CustomersScreen />} />
        <Route
          path={ROUTES.CFA_CUSTOMERS_SCREEN}
          element={<CustomersScreen />}
        />
        <Route
          path={ROUTES.SEARCH_AND_ADD_SCREEN}
          element={<SearchAndAddProductsScreen />}
        />
        <Route
          path={ROUTES.CFA_SEARCH_AND_ADD_SCREEN}
          element={<SearchAndAddProductsScreen />}
        /> */}
        {/* <Route
          path={PHARMA_ROUTES.SELECT_PRINCIPAL_PAGE}
          element={< />}
        /> */}
        {/* <Route
          path={[
            PHARMA_ROUTES.PRODUCTS_LIST,
            PHARMA_CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
          ]}
          element={<ProductsScreen />}
        /> */}
        {/* <Route
          path={PHARMA_CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST}
          element={<ProductsScreen />}
        /> */}
        {/* ORDER ROUTES */}
        {/* <Route path={PHARMA_ROUTES.ORDERS_LIST} element={<OrderScreen />} /> */}

        <Route
          path={PHARMA_ROUTES.TRACK_PO_VIEW_DETAILS}
          element={<PoOrderDetailsScreen />}
        />
        <Route
          path={PHARMA_ROUTES.MANUAL_ORDER}
          element={<SearchAndAddProductsScreen />}
        />
        {/* <Route
          path={PHARMA_ROUTES.UPLOAD_ORDER}
          element={<UploadOrderProductsMappingScreen />}
        /> */}
        {/* <Route
          path={PHARMA_CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST}
          element={<ProductsScreen />}
        /> */}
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
        [PHARMA_ROUTES.MANUAL_RETURN].map((path) => ({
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
    // </BrowserRouter>
  );
};
