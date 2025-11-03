import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import {
  LoadingScreen,
  NotificationToast,
  SELLER_WEBAPP_ROUTES,
  SELLER_WEBAPP_SHARE_ROUTES,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  getWorkspaceId,
  getIsAuthenticated,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { useAppInitialization } from './hooks/app-initialization';

// Lazy-load each screen from @zonofi/seller-ops
const AcceptPaymentsScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.AcceptPaymentsScreen,
  }))
);
const ActiveCustomersScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.ActiveCustomersScreen,
  }))
);
const AddProductScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.AddProductScreen }))
);
const ChoosePlan = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.ChoosePlan }))
);
const CollectPaymentsScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.CollectPaymentsScreen,
  }))
);
const ConversationListScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.ConversationListScreen,
  }))
);
const ConversationMessagesScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.ConversationMessagesScreen,
  }))
);
const CreateInvoiceSucessScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.CreateInvoiceSucessScreen,
  }))
);
const CustomerDetailsScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.CustomerDetailsScreen,
  }))
);
const GeneralPricingScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.GeneralPricingScreen,
  }))
);
const InvoiceDetailsScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.InvoiceDetailsScreen,
  }))
);
const InvoiceListScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.InvoiceListScreen }))
);
const LoginSignupScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.LoginSignupScreen }))
);
const OrderDetailsScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.OrderDetailsScreen }))
);
const OrderListScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.OrderListScreen }))
);
const PaymentDetailsScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.PaymentDetailsScreen,
  }))
);
const PaymentEditScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.PaymentEditScreen }))
);
const PricingProductScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.PricingProductScreen,
  }))
);
const PricingScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.PricingScreen }))
);
const ProductAvailablityScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.ProductAvailablityScreen,
  }))
);
const ProductShareScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.ProductShareScreen }))
);
const ReadyToDispatchScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.ReadyToDispatchScreen,
  }))
);
const SelectTemplateScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.SelectTemplateScreen,
  }))
);
const SendInvoicesScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.SendInvoicesScreen }))
);
const SendPaymentRequestScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.SendPaymentRequestScreen,
  }))
);
const SurveyFormScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.SurveyFormScreen }))
);
const UnauthorizedScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({ default: m.UnauthorizedScreen }))
);
const ViewSelectedInvoicesScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.ViewSelectedInvoicesScreen,
  }))
);
const ViewSelectedProductsScreen = lazy(() =>
  import('@zonofi/seller-ops').then((m) => ({
    default: m.ViewSelectedProductsScreen,
  }))
);

const ORDER_ROUTES = [
  SELLER_WEBAPP_ROUTES.ORDERS_LIST,
  SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST,
  SELLER_WEBAPP_ROUTES.DRAFT_ORDERS_LIST,
  SELLER_WEBAPP_ROUTES.FULFILLED_ORDERS_LIST,
] as const;

const LOGIN_REDIRECT_PATHS = ['/', SELLER_WEBAPP_ROUTES.LOGIN] as const;
const defaultRedirectPath = SELLER_WEBAPP_ROUTES.CONVERSATION_LIST;

export const AppNavigator: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const workspace = useAppSelector(getWorkspaceId);

  const { isLoading } = useAppInitialization();
  const location = useLocation();

  if (isLoading) {
    return <LoadingScreen />;
  }

  const loginRedirect = (
    <Navigate
      to={SELLER_WEBAPP_ROUTES.LOGIN}
      replace
      state={{
        replace: true,
        state: { refUrl: location.pathname + location.search },
      }}
    />
  );

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* Authenticated routes with workspace */}
        {!isEmpty(workspace) && isAuthenticated && (
          <>
            {/* Root and login redirects */}
            {LOGIN_REDIRECT_PATHS.map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <Navigate
                    to={defaultRedirectPath}
                    replace
                    state={{
                      replace: true,
                      state: { refUrl: location.pathname + location.search },
                    }}
                  />
                }
              />
            ))}

            {/* Customer routes */}
            <Route
              path={SELLER_WEBAPP_ROUTES.CUSTOMERS_LIST}
              element={<ActiveCustomersScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}
              element={<CustomerDetailsScreen />}
            >
              <Route path=":customerId" element={<CustomerDetailsScreen />} />
            </Route>

            {/* Order routes */}
            {ORDER_ROUTES.map((path) => (
              <Route key={path} path={path} element={<OrderListScreen />} />
            ))}
            <Route
              path={SELLER_WEBAPP_ROUTES.ORDER_DETAILS}
              element={<OrderDetailsScreen />}
            >
              <Route path=":orderId" element={<OrderDetailsScreen />} />
            </Route>
            <Route
              path={SELLER_WEBAPP_ROUTES.ADD_PRODUCT}
              element={<AddProductScreen />}
            >
              <Route path=":orderId" element={<AddProductScreen />} />
            </Route>
            <Route
              path={SELLER_WEBAPP_ROUTES.READY_TO_DISPATCH}
              element={<ReadyToDispatchScreen />}
            >
              <Route path=":orderId" element={<ReadyToDispatchScreen />} />
            </Route>
            <Route
              path={SELLER_WEBAPP_ROUTES.CREATE_INVOICE_SUCCESS}
              element={<CreateInvoiceSucessScreen />}
            />

            {/* Product routes */}
            <Route
              path={SELLER_WEBAPP_ROUTES.PRODUCT_AVAILABILITY}
              element={<ProductAvailablityScreen />}
            />
            <Route
              path={SELLER_WEBAPP_SHARE_ROUTES.VIEW_SELECTED_PRODUCTS}
              element={<ViewSelectedProductsScreen />}
            />
            <Route
              path={SELLER_WEBAPP_SHARE_ROUTES.SHARE_AVAILABILTY}
              element={<ProductShareScreen />}
            />
            <Route
              path={SELLER_WEBAPP_SHARE_ROUTES.SELECT_SHARE_TEMPLATE}
              element={<SelectTemplateScreen />}
            />

            {/* Pricing routes */}
            <Route
              path={SELLER_WEBAPP_ROUTES.PRICING}
              element={<GeneralPricingScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.CUSTOMER_PRICING}
              element={<PricingScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.CUSTOMER_PRICING_PRODUCTS}
              element={<PricingProductScreen />}
            >
              <Route path=":customerId" element={<PricingProductScreen />} />
            </Route>

            {/* Invoice routes */}
            <Route
              path={SELLER_WEBAPP_ROUTES.INVOICES_LIST}
              element={<InvoiceListScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.INVOICE_DETAILS}
              element={<InvoiceDetailsScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.VIEW_SELECTED_INVOICES}
              element={<ViewSelectedInvoicesScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.SEND_INVOICES}
              element={<SendInvoicesScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST}
              element={<SendPaymentRequestScreen />}
            />

            {/* Payment routes */}
            <Route
              path={SELLER_WEBAPP_ROUTES.PAYMENT}
              element={<CollectPaymentsScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.ACCEPT_PAYMENTS}
              element={<AcceptPaymentsScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.PAYMENT_DETAILS}
              element={<PaymentDetailsScreen />}
            >
              <Route path=":paymentId" element={<PaymentDetailsScreen />} />
            </Route>
            <Route
              path={SELLER_WEBAPP_ROUTES.EDIT_PAYMENT}
              element={<PaymentEditScreen />}
            >
              <Route path=":paymentId" element={<PaymentEditScreen />} />
            </Route>
            <Route
              path={SELLER_WEBAPP_ROUTES.COLLECT_PAYMENT}
              element={<PaymentEditScreen />}
            />

            {/* Conversation routes */}
            <Route
              path={SELLER_WEBAPP_ROUTES.CONVERSATION_LIST}
              element={<ConversationListScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.CONVERSATION_MESSAGES}
              element={<ConversationMessagesScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.CHOOSE_PLAN}
              element={<ChoosePlan />}
            />

            {/* Catch-all for authenticated users with workspace */}
            <Route path="*" element={<UnauthorizedScreen />} />
          </>
        )}

        {/* Public routes (always available) */}
        <Route
          path={SELLER_WEBAPP_ROUTES.SURVEY_FORM}
          element={<SurveyFormScreen />}
        >
          <Route path=":formId" element={<SurveyFormScreen />} />
        </Route>

        {/* Loading state for authenticated users without workspace */}
        {isAuthenticated && isEmpty(workspace) && (
          <Route
            path={SELLER_WEBAPP_ROUTES.LOGIN}
            element={<LoadingScreen />}
          />
        )}

        {/* Unauthenticated routes */}
        {!isAuthenticated && (
          <>
            <Route
              path={SELLER_WEBAPP_ROUTES.LOGIN}
              element={<LoginSignupScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.CHOOSE_PLAN}
              element={<ChoosePlan />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.ERROR_SCREEN}
              element={<UnauthorizedScreen />}
            />
            <Route path="/" element={loginRedirect} />
            <Route path="*" element={loginRedirect} />
          </>
        )}
      </Routes>

      <NotificationToast />
    </Suspense>
  );
};
