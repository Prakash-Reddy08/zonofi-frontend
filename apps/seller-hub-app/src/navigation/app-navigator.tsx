import React, { lazy, Suspense, useEffect } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import {
  CustomerListActionType,
  LoadingScreen,
  NotificationToast,
  SELLER_WEBAPP_ROUTES,
  SELLER_WEBAPP_SHARE_ROUTES,
  SendSelectedType,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  getWorkspaceId,
  getIsAuthenticated,
  dispatch,
  updateAppType,
  APP_TYPE,
  updateExtraDetails,
  removeSearchKey,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';
import { useAppInitialization } from './hooks/app-initialization';
import { LedgerPreviewScreen } from '../screens/ledger-screen/ledger-preview-screen';

const AcceptPaymentsScreen = lazy(() =>
  import(
    '../screens/payment-screens/accept-payment/accept-payments-screen'
  ).then((m) => ({
    default: m.AcceptPaymentsScreen,
  }))
);
const ActiveCustomersScreen = lazy(() =>
  import(
    '../screens/customer-screens/active-customer/active-customers-screen'
  ).then((m) => ({
    default: m.ActiveCustomersScreen,
  }))
);
const AddProductScreen = lazy(() =>
  import('../screens/order-screens/add-product/add-product-screen').then(
    (m) => ({ default: m.AddProductScreen })
  )
);
const ChoosePlan = lazy(() =>
  import('../screens/choose-plan-screen/choose-plan-screen').then((m) => ({
    default: m.ChoosePlan,
  }))
);
const CollectPaymentsScreen = lazy(() =>
  import(
    '../screens/payment-screens/collect-payment/collect-payment-screen'
  ).then((m) => ({
    default: m.CollectPaymentsScreen,
  }))
);
const ConversationListScreen = lazy(() =>
  import(
    '../screens/conversation-screens/conversation-list/conversation-list-screen'
  ).then((m) => ({
    default: m.ConversationListScreen,
  }))
);
const ConversationMessagesScreen = lazy(() =>
  import(
    '../screens/conversation-screens/conversation-messages/conversation-messages-screen'
  ).then((m) => ({
    default: m.ConversationMessagesScreen,
  }))
);
const CreateInvoiceSucessScreen = lazy(() =>
  import(
    '../screens/order-screens/create-invoice-success/create-invoice-success'
  ).then((m) => ({
    default: m.CreateInvoiceSucessScreen,
  }))
);
const CustomerDetailsScreen = lazy(() =>
  import(
    '../screens/customer-screens/customer-details/customer-details-screen'
  ).then((m) => ({
    default: m.CustomerDetailsScreen,
  }))
);
const GeneralPricingScreen = lazy(() =>
  import(
    '../screens/pricing-screens/general-pricing/general-pricing-screen'
  ).then((m) => ({
    default: m.GeneralPricingScreen,
  }))
);
const InvoiceDetailsScreen = lazy(() =>
  import(
    '../screens/invoices-screens/invoice-details/invoice-details-screen'
  ).then((m) => ({
    default: m.InvoiceDetailsScreen,
  }))
);
const InvoiceListScreen = lazy(() =>
  import('../screens/invoices-screens/invoice-list/invoices-list-screen').then(
    (m) => ({ default: m.InvoiceListScreen })
  )
);
const LoginSignupScreen = lazy(() =>
  import('../screens/login-screen/login-screen').then((m) => ({
    default: m.LoginSignupScreen,
  }))
);
const OrderDetailsScreen = lazy(() =>
  import('../screens/order-screens/order-details/order-details-screen').then(
    (m) => ({ default: m.OrderDetailsScreen })
  )
);
const OrderListScreen = lazy(() =>
  import('../screens/order-screens/order-list/order-list-screen').then((m) => ({
    default: m.OrderListScreen,
  }))
);
const PaymentDetailsScreen = lazy(() =>
  import(
    '../screens/payment-screens/payment-details/payment-details-screen'
  ).then((m) => ({
    default: m.PaymentDetailsScreen,
  }))
);
const PaymentEditScreen = lazy(() =>
  import('../screens/payment-screens/payment-edit/payment-edit-screen').then(
    (m) => ({ default: m.PaymentEditScreen })
  )
);
const PricingProductScreen = lazy(() =>
  import(
    '../screens/pricing-screens/pricing-products/pricing-products-screen'
  ).then((m) => ({
    default: m.PricingProductScreen,
  }))
);
const PricingScreen = lazy(() =>
  import('../screens/pricing-screens/customer-cfa-pricing/pricing-screen').then(
    (m) => ({ default: m.PricingScreen })
  )
);
const ProductAvailablityScreen = lazy(() =>
  import(
    '../screens/product-screens/product-availability/product-availability-screen'
  ).then((m) => ({
    default: m.ProductAvailablityScreen,
  }))
);
const ProductShareScreen = lazy(() =>
  import('../screens/product-screens/product-share/product-share-screen').then(
    (m) => ({ default: m.ProductShareScreen })
  )
);
const ReadyToDispatchScreen = lazy(() =>
  import(
    '../screens/order-screens/ready-to-dispatch/ready-to-dispatch-screen'
  ).then((m) => ({
    default: m.ReadyToDispatchScreen,
  }))
);
const SelectTemplateScreen = lazy(() =>
  import(
    '../screens/product-screens/select-template/select-template-screen'
  ).then((m) => ({
    default: m.SelectTemplateScreen,
  }))
);
const SendPaymentRequestScreen = lazy(() =>
  import(
    '../screens/invoices-screens/send-payment-request/send-payment-request-screen'
  ).then((m) => ({
    default: m.SendPaymentRequestScreen,
  }))
);
const SurveyFormScreen = lazy(() =>
  import('../screens/survey-form-screen/survey-form-screen').then((m) => ({
    default: m.SurveyFormScreen,
  }))
);
const UnauthorizedScreen = lazy(() =>
  import('../screens/unauthorized-screens/unauthorized-sreen').then((m) => ({
    default: m.UnauthorizedScreen,
  }))
);
const ViewSelectedInvoicesScreen = lazy(() =>
  import(
    '../screens/invoices-screens/view-selected-invoices/view-selected-invoice-screen'
  ).then((m) => ({
    default: m.ViewSelectedInvoicesScreen,
  }))
);
const ViewSelectedProductsScreen = lazy(() =>
  import(
    '../screens/product-screens/view-selected-products/view-selected-products-screen'
  ).then((m) => ({
    default: m.ViewSelectedProductsScreen,
  }))
);

const SelectCustomerListActionScreen = lazy(() =>
  import(
    '../screens/common-screen/customers-list/select-customer-action-screen'
  ).then((m) => ({
    default: m.SelectCustomerListActionScreen,
  }))
);

const LedgerListViewScreen = lazy(() =>
  import('../screens/ledger-screen/seller-hub-ledger-screen')?.then((m) => ({
    default: m.SellerHubLedgerViewScreen,
  }))
);

const DispatchNotesScreen = lazy(() =>
  import(
    '../screens/dispatch-notes/dispatch-notes-list/dispatch-notes-screen'
  ).then((m) => ({
    default: m.DispatchNotesScreen,
  }))
);

const DispatchNoteDetailsScreen = lazy(() =>
  import(
    '../screens/dispatch-notes/dispatch-note-details/dispatch-note-details-screen'
  ).then((m) => ({
    default: m.DispatchNoteDetailsScreen,
  }))
);
const CustomerProductsListScreen = lazy(() =>
  import(
    '../screens/product-screens/customer-products/customer-products-list-screen'
  ).then((m) => ({
    default: m.CustomerProductsListScreen,
  }))
);
const CustomerCartScreen = lazy(() =>
  import('../screens/cart-screen/customer-cart-screen').then((m) => ({
    default: m.CustomerCartScreen,
  }))
);
const ViewSelectedScreen = lazy(() =>
  import('../screens/common-screen/view-selected/view-selected-screen').then(
    (m) => ({
      default: m.ViewSelectedScreen,
    })
  )
);
const UploadInvoiceScreen = lazy(() =>
  import(
    '../screens/invoices-screens/upload-invoice/upload-invoice-screen'
  ).then((m) => ({
    default: m.UploadInvoiceScreen,
  }))
);
const UploadDispatchNoteScreen = lazy(() =>
  import(
    '../screens/dispatch-notes/uplaod-dispatch-note/upload-dispatch-note-screen'
  ).then((m) => ({
    default: m.UploadDispatchNoteScreen,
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
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const workspace = useAppSelector(getWorkspaceId);
  const isAppAuthenticated = isAuthenticated && !isEmpty(workspace);

  const { originalUrlPath } = useAppInitialization();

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

  useEffect(() => {
    dispatch(updateAppType(APP_TYPE.SELLER_HUB));
  }, []);

  useEffect(() => {
    if (!isAppAuthenticated) return;

    if (originalUrlPath) {
      navigate(originalUrlPath, { replace: true });
      return;
    }

    const refUrl = location.state?.state?.refUrl;
    if (refUrl) {
      navigate(refUrl, { replace: true });
    }
  }, [isAppAuthenticated, originalUrlPath]);

  const onCustomerSelect = (type: CustomerListActionType, item: any) => {
    dispatch(removeSearchKey());
    dispatch(
      updateExtraDetails({
        customerId: item?.id,
        customerName: item?.name ?? item?.companyName ?? '',
        mobile: item?.mobile ?? '',
      })
    );
    switch (type) {
      case CustomerListActionType.SEND_LEDGER:
        navigate(
          SELLER_WEBAPP_ROUTES.LEDGER_LIST.replace(':customerId', item?.id)
        );
        break;
      case CustomerListActionType.CREATE_ORDER:
        navigate(
          SELLER_WEBAPP_ROUTES.PRODUCTS_LIST.replace(':customerId', item?.id)
        );
        break;
      case CustomerListActionType.UPLOAD_INVOICE:
        navigate(
          SELLER_WEBAPP_ROUTES.UPLOAD_INVOICE_CUSTOMER.replace(
            ':customerId',
            item?.id
          )
        );
        break;
      case CustomerListActionType.UPLOAD_DISPATCH_NOTE:
        navigate(
          SELLER_WEBAPP_ROUTES.UPLOAD_DISPATCH_NOTE_CUSTOMER.replace(
            ':customerId',
            item?.id
          )
        );
        break;
      default:
        break;
    }
  };

  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        {/* Authenticated routes with workspace */}
        {isAppAuthenticated && (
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
              path={SELLER_WEBAPP_ROUTES.PRODUCTS_LIST}
              element={<CustomerProductsListScreen />}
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
              path={SELLER_WEBAPP_ROUTES.VIEW_SELECTED_ORDERS}
              element={<ViewSelectedScreen type={SendSelectedType.ORDER} />}
            />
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
            <Route
              path={SELLER_WEBAPP_ROUTES.CREATE_ORDER}
              element={
                <SelectCustomerListActionScreen
                  title="Create Order"
                  type={CustomerListActionType.CREATE_ORDER}
                  onSelectCustomer={(item) =>
                    onCustomerSelect(CustomerListActionType.CREATE_ORDER, item)
                  }
                />
              }
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.CART}
              element={<CustomerCartScreen />}
            >
              <Route path=":customerId" element={<CustomerCartScreen />} />
            </Route>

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
              path={SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST}
              element={<SendPaymentRequestScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.UPLOAD_INVOICE}
              element={
                <SelectCustomerListActionScreen
                  title="Upload Invoice"
                  type={CustomerListActionType.UPLOAD_INVOICE}
                  onSelectCustomer={(item) =>
                    onCustomerSelect(
                      CustomerListActionType.UPLOAD_INVOICE,
                      item
                    )
                  }
                />
              }
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.UPLOAD_INVOICE_CUSTOMER}
              element={<UploadInvoiceScreen />}
            >
              <Route path=":customerId" element={<UploadInvoiceScreen />} />
            </Route>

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
            <Route
              path={SELLER_WEBAPP_ROUTES.VIEW_SELECTED_PAYMENTS}
              element={<ViewSelectedScreen type={SendSelectedType.PAYMENT} />}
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

            {/* Ledger routes */}
            <Route
              path={SELLER_WEBAPP_ROUTES.SEND_LEDGER}
              element={
                <SelectCustomerListActionScreen
                  title="Send Ledger"
                  type={CustomerListActionType.SEND_LEDGER}
                  onSelectCustomer={(item) =>
                    onCustomerSelect(CustomerListActionType.SEND_LEDGER, item)
                  }
                />
              }
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.LEDGER_LIST}
              element={<LedgerListViewScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.PREVIEW_LEDGER_PDF}
              element={<LedgerPreviewScreen />}
            />

            {/* Dispatch Note routes */}
            <Route
              path={SELLER_WEBAPP_ROUTES.DISPATCH_NOTES}
              element={<DispatchNotesScreen />}
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.DISPATCH_NOTE_DETAILS}
              element={<DispatchNoteDetailsScreen />}
            >
              <Route
                path=":dispatchNoteId"
                element={<DispatchNoteDetailsScreen />}
              />
            </Route>
            <Route
              path={SELLER_WEBAPP_ROUTES.VIEW_SELECTED_DISPATCH_NOTES}
              element={
                <ViewSelectedScreen type={SendSelectedType.DISPACH_NOTE} />
              }
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.UPLOAD_DISPATCH_NOTE}
              element={
                <SelectCustomerListActionScreen
                  title="Upload Dispatch Note"
                  type={CustomerListActionType.UPLOAD_DISPATCH_NOTE}
                  onSelectCustomer={(item) =>
                    onCustomerSelect(
                      CustomerListActionType.UPLOAD_DISPATCH_NOTE,
                      item
                    )
                  }
                />
              }
            />
            <Route
              path={SELLER_WEBAPP_ROUTES.UPLOAD_DISPATCH_NOTE_CUSTOMER}
              element={<UploadDispatchNoteScreen />}
            >
              <Route
                path=":customerId"
                element={<UploadDispatchNoteScreen />}
              />
            </Route>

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

        {/* Unauthenticated routes */}
        {!isAppAuthenticated && (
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
