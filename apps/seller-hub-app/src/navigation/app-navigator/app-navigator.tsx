import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import {
  CatalogueView,
  defaultDateRangeValue,
  LoadingScreen,
  SELLER_WEBAPP_ROUTES,
  SELLER_WEBAPP_SHARE_ROUTES,
} from '@zonofi/seller-hub';
import {
  ActiveCustomersScreen,
  AddProductScreen,
  CustomerDetailsScreen,
  GeneralPricingScreen,
  OrderDetailsScreen,
  OrderListScreen,
  ProductAvailablityScreen,
  SurveyFormScreen,
  UnauthorizedScreen,
  ReadyToDispatchScreen,
  CreateInvoiceSucessScreen,
  PricingScreen,
  ViewSelectedProductsScreen,
  SelectTemplateScreen,
  ProductShareScreen,
  PricingProductScreen,
  AcceptPaymentsScreen,
  PaymentDetailsScreen,
  LoginSignupScreen,
  PaymentEditScreen,
  InvoiceListScreen,
  InvoiceDetailsScreen,
  ViewSelectedInvoicesScreen,
  ConversationListScreen,
  CollectPaymentsScreen,
  ConversationMessagesScreen,
  SendInvoicesScreen,
  SendPaymentRequestScreen,
  SelectInvoicesScreen,
} from '../../screens';
import {
  dispatch,
  OnGuestUserAuthenticated,
  updateCustomerId,
  updateTeamMemberId,
  updateScreenOrientation,
  ScreenOrientationType,
  updateAppliedDateRange,
  clearSelectedItemIds,
  useAppSelector,
  getToken,
  useLazyGetWorkspaceQuery,
  updateWorkspace,
  getSellerWorkspaceId,
  useGetConfigDetailsMutation,
  ConfigModule,
  updateCatalogConfig,
  getIsAuthenticated,
  getUserAuthPermissions,
  useLazyGetUserPermissionsQuery,
  updateUserPermissions,
  authenticate,
  logOut,
  clearCollectPaymentSuccess,
  clearSelectedItemsMap,
  updateWorkspaces,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';

const OrderRoutes = [
  SELLER_WEBAPP_ROUTES.ORDERS_LIST,
  SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST,
  SELLER_WEBAPP_ROUTES.DRAFT_ORDERS_LIST,
  SELLER_WEBAPP_ROUTES.FULFILLED_ORDERS_LIST,
];

export const AppNavigator: React.FC = () => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryToken = searchParams.get('token');
  const sellerWorkspaceId = searchParams.get('sellerWorkspaceId');
  const teamMemberId = searchParams.get('teamMemberId');
  const customerId = searchParams.get('customerId');
  const token = useAppSelector(getToken);
  const [fetchWorkspaces, fetchWorkspacesRes] = useLazyGetWorkspaceQuery();
  const [getConfigAPI] = useGetConfigDetailsMutation();
  const userPermissions = useAppSelector(getUserAuthPermissions);
  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();
  const workspace = useAppSelector(getSellerWorkspaceId);
  const originalUrlPath = useRef<string | null>(null);

  const [shouldClearParamsAfterAuth, setShouldClearParamsAfterAuth] =
    useState(false);
  const [originalPathBeforeLogout, setOriginalPathBeforeLogout] =
    useState<string>('');

  const targetPath = useMemo(() => {
    const newParams = new URLSearchParams(searchParams);
    // Remove the ones you don’t want
    newParams.delete('token');
    newParams.delete('sellerWorkspaceId');

    // Navigate to same path with cleaned query
    const targetPath = originalUrlPath?.current
      ? undefined
      : `${originalUrlPath.current}?${newParams.toString()}`;
    return targetPath;
  }, [originalPathBeforeLogout]);

  const clearParams = () => {
    if (targetPath) navigate(targetPath, { replace: true });
  };

  useEffect(() => {
    if (queryToken) {
      if (!originalUrlPath?.current) {
        originalUrlPath.current = location?.pathname;
      }
      setOriginalPathBeforeLogout(location?.pathname);
      dispatch(logOut());
      dispatch(OnGuestUserAuthenticated(queryToken));
      setShouldClearParamsAfterAuth(true);
      dispatch(authenticate());
    }
    if (teamMemberId) {
      dispatch(updateTeamMemberId(teamMemberId));
    }
    if (customerId) {
      dispatch(updateCustomerId(customerId));
    }
  }, [queryToken, teamMemberId, customerId]);

  useEffect(() => {
    if (token && isAuthenticated) {
      (async () => {
        if (!workspace || isEmpty(workspace)) {
          const workspaces = await fetchWorkspaces().unwrap();
          if (workspaces && !isEmpty(workspaces)) {
            const currentWorkspace =
              workspaces.find((x) => x.id === sellerWorkspaceId) ??
              workspaces[0];
            dispatch(updateWorkspace(currentWorkspace));
            dispatch(updateWorkspaces(workspaces));
            dispatch(authenticate());
            getConfigAPI({
              workspaceId: currentWorkspace.id,
              module: ConfigModule.CATALOGUE,
              rollback: false,
            })
              .unwrap()
              .then((response) => {
                dispatch(
                  updateCatalogConfig(
                    response?.config.catalogueView ?? CatalogueView.ListView,
                  ),
                );
              });
          }
          getConfigAPI({
            workspaceId: String(sellerWorkspaceId || workspaces?.[0]?.id),
            module: ConfigModule.CATALOGUE,
            rollback: false,
          })
            .unwrap()
            .then((response) => {
              dispatch(
                updateCatalogConfig(
                  response?.config.catalogueView ?? CatalogueView.ListView,
                ),
              );
            });
        }
      })();
      if (isEmpty(userPermissions)) {
        getUserPermissionsReq()
          ?.unwrap()
          ?.then((response) => {
            if (!isEmpty(response)) {
              dispatch(updateUserPermissions(response || []));
            }
          });
      }
    }
  }, [sellerWorkspaceId, token, userPermissions, workspace, isAuthenticated]);

  useEffect(() => {
    if (shouldClearParamsAfterAuth && isAuthenticated && !isEmpty(workspace)) {
      clearParams();
      setShouldClearParamsAfterAuth(false); // Reset the flag
    }
  }, [shouldClearParamsAfterAuth, isAuthenticated, workspace]);

  useEffect(() => {
    const handleOrientationChange = () => {
      const rawOrientation =
        window.screen.orientation?.type || ScreenOrientationType.PORTRAIT;

      const normalizedOrientation = rawOrientation.includes('landscape')
        ? ScreenOrientationType.LANDSCAPE
        : ScreenOrientationType.PORTRAIT;

      dispatch(updateScreenOrientation(normalizedOrientation));
    };

    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);

    handleOrientationChange();

    return () => {
      window.removeEventListener('orientationchange', handleOrientationChange);
      window.removeEventListener('resize', handleOrientationChange);
    };
  }, []);

  useEffect(() => {
    const handleBeforeUnload = () => {
      dispatch(updateAppliedDateRange(defaultDateRangeValue));
      dispatch(clearSelectedItemIds());
      dispatch(clearCollectPaymentSuccess());
      dispatch(clearSelectedItemsMap());
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  if (fetchWorkspacesRes.isLoading && !isAuthenticated && isEmpty(workspace)) {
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
    <Routes>
      {!isEmpty(workspace) && isAuthenticated && (
        <>
          {/* Redirect root and login to customers list or original path */}
          {['/', SELLER_WEBAPP_ROUTES.LOGIN].map((path) => (
            <Route
              key={path}
              path={path}
              element={
                <Navigate
                  to={
                    originalUrlPath?.current ??
                    SELLER_WEBAPP_ROUTES.CONVERSATION_LIST
                  }
                  replace
                  state={{
                    replace: true,
                    state: { refUrl: location.pathname + location.search },
                  }}
                />
              }
            />
          ))}
          <Route path={'*'} element={<UnauthorizedScreen />} />

          {/* Customers route */}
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

          {/* Orders route */}
          {OrderRoutes.map((path) => (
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

          {/* Pricing Routes */}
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
          {/* <Route
            path={SELLER_WEBAPP_ROUTES.CFA_PRICING}
            element={<PricingScreen />}
          />
          <Route
            path={SELLER_WEBAPP_ROUTES.CFA_PRICING_PRODUCTS}
            element={<PricingProductScreen />}
          >
            <Route path=":cfaId" element={<PricingProductScreen />} />
          </Route> */}

          {/* Invoice Routes */}
          <Route
            path={SELLER_WEBAPP_ROUTES.INVOICES_LIST}
            element={<InvoiceListScreen />}
          />
          <Route
            path={SELLER_WEBAPP_ROUTES.INVOICE_DETAILS}
            element={<InvoiceDetailsScreen />}
          />
          <Route
            path={SELLER_WEBAPP_ROUTES.SELECT_INVOICES}
            element={<SelectInvoicesScreen />}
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

          {/* Payment Routes */}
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

          {/* Conversation Routes */}
          <Route
            path={SELLER_WEBAPP_ROUTES.CONVERSATION_LIST}
            element={<ConversationListScreen />}
          />
          <Route
            path={SELLER_WEBAPP_ROUTES.CONVERSATION_MESSAGES}
            element={<ConversationMessagesScreen />}
          />
        </>
      )}
      {/* Extra/No route */}
      <Route
        path={SELLER_WEBAPP_ROUTES.SURVEY_FORM}
        element={<SurveyFormScreen />}
      >
        <Route path=":formId" element={<SurveyFormScreen />} />
      </Route>
      {isAuthenticated &&
        isEmpty(workspace) &&
        fetchWorkspacesRes?.isLoading && (
          <Route
            path={SELLER_WEBAPP_ROUTES.LOGIN}
            element={<LoadingScreen />}
          />
        )}
      {!isAuthenticated && (
        <>
          <Route
            path={SELLER_WEBAPP_ROUTES.LOGIN}
            element={<LoginSignupScreen />}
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
  );
};
