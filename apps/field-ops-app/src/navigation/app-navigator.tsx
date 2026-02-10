import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import {
  FIELD_OPS_ROUTES,
  LoadingScreen,
  NotificationToast,
  SendSelectedType,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  getWorkspaceId,
  getIsAuthenticated,
  dispatch,
  updateAppType,
  APP_TYPE,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { useAppInitialization } from './app-initialization';
import { FieldOpsUploadSummaryScreen } from '../screens/upload-summary/upload-summary';
import { FieldOpsCustomerListScreen } from '../screens/field-ops-customer-list';
import {
  DaybookOrderDetailsScreen,
  DaybookScreen,
  DaybookScreenAddProduct,
  DaybookScreenDispatchNoteDetails,
  DaybookScreenInvoiceDetails,
  DaybookScreenInvoiceHandleSendRequests,
  DaybookScreenPaymentDetails,
  DaybookScreenPaymentEdit,
  DaybookScreenSendPaymentRequest,
  ViewSelectedScreen,
} from '../screens/daybook-screens';
import { UnauthorizedScreen } from '../screens/unauthorized-screens';
import { LoginSignupScreen } from '../screens/login-screen';
import { FindReplaceCustomer } from '../screens/find-replace-customer/find-replace-customer';
import { FieldOpsRouteDetailsScreen } from '../screens/field-ops-customer-list/field-ops-route-details';
import { ConversationListScreen } from '../screens/conversation-screens';
import { ConversationMessagesScreen } from '../screens/conversation-screens/conversation-messages-screen';
import { OfflineCartScreen } from '../screens/cart-screens';
import { FieldOpsProductsScreen } from '../screens/products-screen/products-screen';
import { FieldOpsCart } from '../screens/field-ops-cart/field-ops-cart';
import { FieldOpsLedgerScreen } from '../screens/ledger-screen';
import {
  AddCfaScreen,
  AddCustomerScreen,
  AssignBeatPlanScreen,
  AssignRoutesScreen,
  CustomerCheckInScreen,
  CustomerListScreen,
  CustomerLocationScreen,
  CustomerProfileScreen,
  OfflineCollectPaymentScreen,
  OfflinePaymentDetailsScreen,
} from '../screens/customer-screen';
import { CustomerProfileInvoiceScreen } from '../screens/customer-profile-transaction-screens/customer-profile-invoice-screen';
import { CustomerProfileInvoiceDetails } from '../screens/customer-profile-transaction-screens/customer-profile-invoice-details';
import { FieldOpsPreviewLedgerScreen } from '../screens/ledger-screen/field-ops-preview-ledger-screen';
import { CustomerProfileOrderScreen } from '../screens/customer-profile-transaction-screens/customer-profile-order-screen';
import { CustomerProfileOrderDetailsScreen } from '../screens/customer-profile-transaction-screens/customer-profile-order-details-screen';
import { CustomerProfilePaymentDetailsScreen } from '../screens/customer-profile-transaction-screens/customer-profile-payment-details-screen';
import { CustomerProfilePaymentScreen } from '../screens/customer-profile-transaction-screens/customer-profile-payment-screen';
import { CustomerProfileDispatchNoteScreen } from '../screens/customer-profile-transaction-screens/customer-profile-dispatch-note-screen';
import { SyncActivityScreen } from '../screens/sync-screen/sync-activity-screen';

const DAYBOOK_ROUTES = [
  FIELD_OPS_ROUTES.ORDERS_LIST,
  FIELD_OPS_ROUTES.INVOICES_LIST,
  FIELD_OPS_ROUTES.PAYMENT,
  FIELD_OPS_ROUTES.DISPATCH_NOTES,
] as const;

// const DAYBOOK_DETAILS_ROUTES = [
//   {[FIELD_OPS_ROUTES.ORDER_DETAILS] : <OrderDetails />},

// ]

export const AppNavigator: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const workspace = useAppSelector(getWorkspaceId);

  const location = useLocation();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { isLoading } = useAppInitialization();

  const loginRedirect = (
    <Navigate
      to={FIELD_OPS_ROUTES.LOGIN}
      replace
      state={{
        replace: true,
        state: { refUrl: location.pathname + location.search },
      }}
    />
  );

  useEffect(() => {
    dispatch(updateAppType(APP_TYPE.FIELDS_OPS));
  }, []);

  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        {/* Authenticated routes with workspace */}
        {!isEmpty(workspace) && isAuthenticated && (
          <>
            {/* Root and login redirects */}
            <Route
              key={FIELD_OPS_ROUTES.LOGIN}
              path={FIELD_OPS_ROUTES.LOGIN}
              element={
                <Navigate
                  to={FIELD_OPS_ROUTES.CUSTOMER_LIST}
                  replace
                  state={{
                    replace: true,
                    state: { refUrl: location.pathname + location.search },
                  }}
                />
              }
            />
            <Route
              key={FIELD_OPS_ROUTES.HOME}
              path={FIELD_OPS_ROUTES.HOME}
              element={
                <Navigate
                  to={FIELD_OPS_ROUTES.CUSTOMER_LIST}
                  replace
                  state={{
                    replace: true,
                    state: { refUrl: location.pathname + location.search },
                  }}
                />
              }
            />

            <Route
              path={FIELD_OPS_ROUTES.UPLOAD}
              element={<FieldOpsUploadSummaryScreen />}
            />
            <Route
              path={FIELD_OPS_ROUTES.PRODUCTS_LIST}
              element={<FieldOpsProductsScreen />}
            />
            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_LIST}
              element={<FieldOpsCustomerListScreen />}
            />
            <Route
              path={FIELD_OPS_ROUTES.ROUTE_DETAILS}
              element={<FieldOpsRouteDetailsScreen />}
            />
            <Route
              path={FIELD_OPS_ROUTES.FIND_REPLACE_CUSTOMER}
              element={<FindReplaceCustomer />}
            />

            <Route
              path={`${FIELD_OPS_ROUTES.CUSTOMER_PROFILE}`}
              element={<CustomerProfileScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_PROFILE_INVOICE}
              element={<CustomerProfileInvoiceScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_PROFILE_PAYMENT}
              element={<CustomerProfilePaymentScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_PROFILE_DISPATCH_NOTE}
              element={<CustomerProfileDispatchNoteScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_PROFILE_ORDER}
              element={<CustomerProfileOrderScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_PROFILE_ORDER_DETAILS}
              element={<CustomerProfileOrderDetailsScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_PROFILE_INVOICE_DETAILS}
              element={<CustomerProfileInvoiceDetails />}
            />

            <Route
              path={`${FIELD_OPS_ROUTES.ADD_CUSTOMER_LIST}`}
              element={<CustomerListScreen />}
            />
            <Route
              path={`${FIELD_OPS_ROUTES.ADD_CUSTOMER}`}
              element={<AddCustomerScreen />}
            />
            <Route
              path={`${FIELD_OPS_ROUTES.CUSTOMER_LOCATION}`}
              element={<CustomerLocationScreen />}
            />
            <Route
              path={FIELD_OPS_ROUTES.ASSIGN_ROUTES}
              element={<AssignRoutesScreen />}
            />

            <Route
              path={`${FIELD_OPS_ROUTES.ADD_CFA}`}
              element={<AddCfaScreen />}
            />
            <Route
              path={`${FIELD_OPS_ROUTES.ASSIGN_BEAT_PLAN}`}
              element={<AssignBeatPlanScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.CUSTOMER_PROFILE_PAYMENT_DETAILS}
              element={<CustomerProfilePaymentDetailsScreen />}
            />
            <Route
              path={`${FIELD_OPS_ROUTES.CUSTOMER_CHECK_IN}`}
              element={<CustomerCheckInScreen />}
            />

            {DAYBOOK_ROUTES.map((route) => (
              <Route path={route} element={<DaybookScreen />} />
            ))}

            <Route
              path={FIELD_OPS_ROUTES.DAYBOOK}
              element={
                <Navigate
                  to={FIELD_OPS_ROUTES.ORDERS_LIST}
                  replace
                  state={{
                    replace: true,
                    state: { refUrl: location.pathname + location.search },
                  }}
                />
              }
            />
            <Route
              path={FIELD_OPS_ROUTES.VIEW_SELECTED_ORDERS}
              element={<ViewSelectedScreen type={SendSelectedType.ORDER} />}
            />

            <Route
              path={FIELD_OPS_ROUTES.ORDER_DETAILS}
              element={<DaybookOrderDetailsScreen />}
            >
              <Route path=":orderId" element={<DaybookOrderDetailsScreen />} />
            </Route>

            <Route
              path={FIELD_OPS_ROUTES.INVOICE_DETAILS}
              element={<DaybookScreenInvoiceDetails />}
            />

            <Route
              path={FIELD_OPS_ROUTES.PAYMENT_DETAILS}
              element={<DaybookScreenPaymentDetails />}
            >
              <Route
                path=":paymentId"
                element={<DaybookScreenPaymentDetails />}
              />
            </Route>

            <Route
              path={FIELD_OPS_ROUTES.DISPATCH_NOTE_DETAILS}
              element={<DaybookScreenDispatchNoteDetails />}
            />
            <Route
              path={FIELD_OPS_ROUTES.VIEW_SELECTED_DISPATCH_NOTES}
              element={
                <ViewSelectedScreen type={SendSelectedType.DISPACH_NOTE} />
              }
            />

            <Route
              path={`${FIELD_OPS_ROUTES.ADD_PRODUCT}/:orderId`}
              element={<DaybookScreenAddProduct />}
            />

            <Route
              path={FIELD_OPS_ROUTES.VIEW_SELECTED_INVOICES}
              element={<DaybookScreenInvoiceHandleSendRequests />}
            />

            <Route
              path={FIELD_OPS_ROUTES.SEND_PAYMENT_REQUEST}
              element={<DaybookScreenSendPaymentRequest />}
            />

            <Route
              path={FIELD_OPS_ROUTES.EDIT_PAYMENT}
              element={<DaybookScreenPaymentEdit />}
            >
              <Route path=":paymentId" element={<DaybookScreenPaymentEdit />} />
            </Route>

            <Route
              path={FIELD_OPS_ROUTES.VIEW_SELECTED_PAYMENTS}
              element={<ViewSelectedScreen type={SendSelectedType.PAYMENT} />}
            />
            <Route
              path={FIELD_OPS_ROUTES.ISSUES}
              element={<ConversationListScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.ISSUE_DETAILS}
              element={<ConversationMessagesScreen />}
            >
              <Route
                path={':conversationId'}
                element={<ConversationMessagesScreen />}
              />
            </Route>

            <Route
              path={FIELD_OPS_ROUTES.OFFLINE_CART}
              element={<OfflineCartScreen />}
            >
              <Route path=":customerId" element={<OfflineCartScreen />} />
            </Route>

            <Route
              path={FIELD_OPS_ROUTES.OFFLINE_CART_LIST}
              element={<FieldOpsCart />}
            >
              <Route path=":customerId" element={<OfflineCartScreen />} />
            </Route>

            <Route
              path={FIELD_OPS_ROUTES.OFFLINE_COLLECT_PAYMENT}
              element={<OfflineCollectPaymentScreen />}
            />
            <Route
              path={FIELD_OPS_ROUTES.OFFLINE_COLLECT_PAYMENT}
              element={<OfflineCollectPaymentScreen />}
            >
              <Route
                path=":customerId"
                element={<OfflineCollectPaymentScreen />}
              />
            </Route>

            <Route
              path={FIELD_OPS_ROUTES.OFFLINE_PAYMENT_DETAILS}
              element={<OfflinePaymentDetailsScreen />}
            >
              <Route
                path=":customerId"
                element={<OfflinePaymentDetailsScreen />}
              />
            </Route>

            <Route
              path={FIELD_OPS_ROUTES.LEDGER_LIST}
              element={<FieldOpsLedgerScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.PREVIEW_LEDGER_PDF}
              element={<FieldOpsPreviewLedgerScreen />}
            />

            <Route
              path={FIELD_OPS_ROUTES.SYNC}
              element={<SyncActivityScreen />}
            />
            {/* Catch-all for authenticated users with workspace */}
            <Route path="*" element={<UnauthorizedScreen />} />
          </>
        )}

        {/* Unauthenticated routes */}
        {!isAuthenticated && (
          <>
            <Route
              path={FIELD_OPS_ROUTES.LOGIN}
              element={<LoginSignupScreen />}
            />
            <Route path="*" element={loginRedirect} />
          </>
        )}

        <Route
          path={FIELD_OPS_ROUTES.ERROR_SCREEN}
          element={<UnauthorizedScreen />}
        />
      </Routes>

      <NotificationToast />
    </Suspense>
  );
};
