import React from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useRoutes,
} from 'react-router-dom';
import {
  OrderScreen,
  OrderDetailsScreen,
  SchemesScreen,
  InvoicesScreen,
  LedgerScreen,
  ProductsScreen,
  DivisionsScreen,
  PoOrderDetailsScreen,
  InvoiceDetailsScreen,
  UploadOrderProductsMappingScreen,
  CustomersScreen,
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
  BulkUploadScreen,
  PaymentsScreen,
  PrincipalOrderScreen,
  PriceList,
  PriceListUpload,
  EditPriceList,
  OrderByCFAReportScreen,
  CFACustomerWiseProductReportScreen,
  OrderDetailsReportScreen,
  CustomerPerformanceReportScreen,
  ProductPerformanceReportScreen,
  SalesLeaderboardReportScreen,
  InvoiceReportScreen,
  SalesTeamCheckinReportScreen,
  PaymentReportScreen,
  CampaignScreen,
  CampaignDetailScreen,
  ProductsUploadHistory,
  CustomersUploadHistory,
  CreateSchemeScreen,
  SyncCustomersFromWhatsapp,
  DynamicSegmentsReportScreen,
  DynamicSegmentsReportDetails,
  SegmentsScreen,
  SegmentDetailsScreen,
  CreateBeatPlanScreen,
  DashboardScreen,
  GroupsScreen,
  BeatPlanScreen,
  SalesTeamScreen,
} from '../../screens';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  PERMISSIONS_LIST,
} from '@zonofi/shared';
import {
  getUserPermissions,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export const AppNavigator = () => {
  const location = useLocation();
  const userPermissions = useAppSelector(getUserPermissions);
  const permissionWrapper = (
    permissions: Array<string>,
    Children: React.FC
  ) => {
    const hasPermission =
      userPermissions &&
      permissions.some((item) => userPermissions.includes(item));

    if (!_.isEmpty(permissions) && !hasPermission) {
      return (
        <Navigate
          to={ALL_ROUTES.HOME_PAGE.path}
          replace
          state={{ from: location }}
        />
      );
    }

    return <Children />;
  };

  return (
    <>
      <Routes>
        <Route
          path={CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.path}
          element={permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions,
            SearchAndAddProductsScreen
          )}
        />
      </Routes>
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.TRACK_PO_VIEW_DETAILS.path,
          CFA_COMMERCE_APP_ROUTES.TRACK_PO_VIEW_DETAILS,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.TRACK_PO_VIEW_DETAILS.permissions,
            PoOrderDetailsScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.CFA_REPORTS].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
            OrderByCFAReportScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_LINE_REPORTS].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
            CFACustomerWiseProductReportScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_REPORTS].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
            OrderDetailsReportScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.SALES_LEADERBOARD_REPORTS].map(
          (path) => ({
            path,
            element: permissionWrapper(
              CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
              SalesLeaderboardReportScreen
            ),
          })
        )
      )}
      {/* {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.SALES_TEAM_ACTIVITY_MEMBER_DETAILS].map(
          (path) => ({
            path,
            element: permissionWrapper(
              CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
              SalesMemberDetailsFromReportScreen
            ),
          })
        )
      )} */}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.INVOICE_REPORTS].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
            InvoiceReportScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.PAYMENT_REPORTS].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
            PaymentReportScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.SALES_TEAM_CHECKIN_REPORTS].map(
          (path) => ({
            path,
            element: permissionWrapper(
              CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
              SalesTeamCheckinReportScreen
            ),
          })
        )
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS].map(
          (path) => ({
            path,
            element: permissionWrapper(
              CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
              CustomerPerformanceReportScreen
            ),
          })
        )
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCT_PERFORMACE_REPORTS].map(
          (path) => ({
            path,
            element: permissionWrapper(
              CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
              ProductPerformanceReportScreen
            ),
          })
        )
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.DYNAMIC_SEGMENTS_REPORTS].map(
          (path) => ({
            path,
            element: permissionWrapper(
              CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
              DynamicSegmentsReportScreen
            ),
          })
        )
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.DYNAMIC_SEGMENTS_REPORTS_DETAILS].map(
          (path) => ({
            path,
            element: permissionWrapper(
              CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
              DynamicSegmentsReportDetails
            ),
          })
        )
      )}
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
          CFA_COMMERCE_APP_ROUTES.SEGMENTS_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.SEGMENT_LIST.path,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.SEGMENT_LIST.permissions,
            SegmentsScreen
          ),
        }))
      )}

      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.SEGMENT_CREATE,
          CFA_COMMERCE_APP_ROUTES.SEGMENT_VIEW_DETAILS,
          CFA_COMMERCE_APP_ROUTES.SEGMENT_EDIT,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.SEGMENT_LIST.permissions,
            SegmentDetailsScreen
          ),
        }))
      )}

      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.GROUP_SEGMENTS,
          CFA_COMMERCE_APP_ROUTES.FIELD_OPS_ROUTES,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.SEGMENT_LIST.permissions,
            GroupsScreen
          ),
        }))
      )}

      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.FIELD_OPS_DASHBOARD].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.SEGMENT_LIST.permissions,
            DashboardScreen
          ),
        }))
      )}

      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.FIELD_OPS_SALES_TEAM].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.SEGMENT_LIST.permissions,
            SalesTeamScreen
          ),
        }))
      )}

      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_PAYMENT_DETAILS.path,
          CUSTOMER_COMMERCE_APP_ROUTES.PAYMENTS_VIEW_DETAILS.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.LEDGERS_PAYMENT_DETAILS,
          CFA_COMMERCE_APP_ROUTES.PAYMENTS_VIEW_DETAILS,
          CFA_COMMERCE_APP_ROUTES.LEDGERS_PAYMENT_DETAILS,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions,
            PaymentDetailsScreen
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
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
            ProductsScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_UPLOAD_HISTORY].map((path) => ({
          path,
          element: permissionWrapper([], ProductsUploadHistory),
        }))
      )}
      {useRoutes(
        [
          PRINCIPAL_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN,
          PRINCIPAL_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN,
        ].map((path) => ({
          path,
          element: permissionWrapper([], BeatPlanScreen),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.SALES_TEAM].map((path) => ({
          path,
          element: permissionWrapper([], SalesTeamScreen),
        }))
      )}

      {useRoutes(
        [
          PRINCIPAL_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_ROUTE,
          PRINCIPAL_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_CUSTOMER,
          PRINCIPAL_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_EDIT,
        ].map((path) => ({
          path,
          element: permissionWrapper([], CreateBeatPlanScreen),
        }))
      )}

      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_HISTORY].map(
          (path) => ({
            path,
            element: permissionWrapper([], CustomersUploadHistory),
          })
        )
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
          CFA_COMMERCE_APP_ROUTES.INVOICES_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_LIST.path,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_LIST.permissions,
            InvoicesScreen
          ),
        }))
      )}
      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.PAYMENTS_LIST,
          CUSTOMER_COMMERCE_APP_ROUTES.PAYMENTS_LIST.path,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_VIEW_DETAILS.permissions,
            PaymentsScreen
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
            PrincipalOrderScreen
          ),
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.CUSTOMERS_MANUAL_ORDER].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions,
            SearchAndAddProductsScreen
          ),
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
        [
          CFA_COMMERCE_APP_ROUTES.INVOICE_VIEW_DETAILS,
          CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_VIEW_DETAILS.path,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_VIEW_DETAILS.permissions,
            InvoiceDetailsScreen
          ),
        }))
      )}

      {useRoutes(
        [
          CFA_COMMERCE_APP_ROUTES.CREATE_SCHEME_VIEW,
          CUSTOMER_COMMERCE_APP_ROUTES.CREATE_SCHEME_VIEW.path,
          CUSTOMER_COMMERCE_APP_ROUTES.SCHEME_VIEW_DETAILS.path,
        ].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.CREATE_SCHEME_VIEW.permissions,
            CreateSchemeScreen
          ),
        }))
      )}

      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.UPLOAD_ORDER_SELECT_CUSTOMER].map((path) => ({
          path,
          element: permissionWrapper(
            CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.permissions,
            CfaUploadOrderSelectCustomerScreen
          ),
        }))
      )}
      {useRoutes(
        [ALL_ROUTES.DIVISIONS_LIST].map(({ path, permissions }) => ({
          path,
          element: permissionWrapper(permissions, DivisionScreen),
        }))
      )}
      {useRoutes(
        [ALL_ROUTES.CFA_LIST].map(({ path, permissions }) => ({
          path: path,
          element: permissionWrapper(permissions, CfaScreen),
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
          element: permissionWrapper(
            PERMISSIONS_LIST.CFA_LIST.permissions,
            CfaScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_SETTINGS].map((path) => ({
          path,
          element: permissionWrapper(
            ALL_ROUTES.DIVISION_CONFIGURATION_SETTINGS.permissions,
            DivisionScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_SETTINGS].map((path) => ({
          path,
          element: permissionWrapper(
            ALL_ROUTES.CUSTOMER_SETTINGS.permissions,
            ConfigCustomersScreen
          ),
        }))
      )}
      {useRoutes(
        [
          CUSTOMER_COMMERCE_APP_ROUTES.WORKSPACE_SETTINGS.path,
          PRINCIPAL_COMMERCE_APP_ROUTES.WORKSPACE_SETTINGS,
        ].map((path) => ({
          path,
          element: permissionWrapper([], WorkspaceScreen),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_GROUP_SETTINGS].map((path) => ({
          path,
          element: permissionWrapper(
            ALL_ROUTES.CUSTOMER_GROUP_SETTINGS.permissions,
            CustomersGroupsScreen
          ),
        }))
      )}
      {useRoutes(
        [PRINCIPAL_COMMERCE_APP_ROUTES.DIVISION_CONFIGURATION_SETTINGS].map(
          (path) => ({
            path,
            element: permissionWrapper(
              ALL_ROUTES.DIVISION_CONFIGURATION_SETTINGS.permissions,
              DivisionsScreen
            ),
          })
        )
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.CUSTOMER_BULK_FILE_UPLOAD].map((path) => ({
          path,
          element: permissionWrapper([], BulkUploadScreen),
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.PRODUCTS_BULK_FILE_UPLOAD].map((path) => ({
          path,
          element: permissionWrapper([], BulkUploadScreen),
        }))
      )}
      {useRoutes(
        [ALL_ROUTES.DIVISIONS_BULK_FILE_UPLOAD.path].map((path) => ({
          path,
          element: permissionWrapper([], BulkUploadScreen),
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.HEAD_DIVISIONS_BULK_FILE_UPLOAD].map(
          (path) => ({
            path,
            element: permissionWrapper([], BulkUploadScreen),
          })
        )
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.SCHEMES_BULK_FILE_UPLOAD].map((path) => ({
          path,
          element: permissionWrapper([], BulkUploadScreen),
        }))
      )}

      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.SYNC_CUSTOMERS].map((path) => ({
          path,
          element: permissionWrapper([], SyncCustomersFromWhatsapp),
        }))
      )}

      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.LEDGER_BULK_FILE_UPLOAD].map((path) => ({
          path,
          element: permissionWrapper([], BulkUploadScreen),
        }))
      )}
      {useRoutes(
        [ALL_ROUTES.CFA_BULK_FILE_UPLOAD.path].map((path) => ({
          path,
          element: permissionWrapper([], BulkUploadScreen),
        }))
      )}
      {/* Roters of Price List */}
      {/* Price list */}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.PRICE_LIST].map((path) => ({
          path,
          element: permissionWrapper(
            PERMISSIONS_LIST.PRICE_LIST.permission,
            PriceList
          ),
        }))
      )}
      {/* Price List Upload */}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.PRICE_LIST_UPLOAD].map((path) => ({
          path,
          element: permissionWrapper([], PriceListUpload),
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.EDIT_PRICE_LIST].map((path) => ({
          path,
          element: permissionWrapper([], EditPriceList),
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST].map((path) => ({
          path,
          element: permissionWrapper([], CampaignScreen),
        }))
      )}
      {useRoutes(
        [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS].map((path) => ({
          path,
          element: permissionWrapper([], CampaignDetailScreen),
        }))
      )}
    </>
  );
};
