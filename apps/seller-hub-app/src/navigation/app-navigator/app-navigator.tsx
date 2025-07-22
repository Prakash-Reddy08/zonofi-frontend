import React, { useEffect } from 'react';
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
  SELLER_HUB_LOGIN_ROUTES,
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
  LoginSignupScreen,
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
  const [fetchWorkspaces] = useLazyGetWorkspaceQuery();
  const [getConfigAPI] = useGetConfigDetailsMutation();
  const userPermissions = useAppSelector(getUserAuthPermissions);
  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();
  const workspace = useAppSelector(getSellerWorkspaceId);

  const clearParams = () => {
    const newParams = new URLSearchParams(searchParams);

    // Remove the ones you don’t want
    newParams.delete('token');
    newParams.delete('sellerWorkspaceId');

    // Navigate to same path with cleaned query
    navigate(`${location.pathname}?${newParams.toString()}`, { replace: true });
  };

  useEffect(() => {
    if (queryToken) {
      dispatch(OnGuestUserAuthenticated(queryToken));
      dispatch(authenticate());
      navigate(SELLER_WEBAPP_ROUTES.ORDERS_LIST);
    }
    if (teamMemberId) {
      dispatch(updateTeamMemberId(teamMemberId));
    }
    if (customerId) {
      dispatch(updateCustomerId(customerId));
    }
    clearParams();
  }, [queryToken, teamMemberId, customerId]);

  useEffect(() => {
    if (token && (sellerWorkspaceId || isAuthenticated)) {
      if (isEmpty(userPermissions)) {
        getUserPermissionsReq()
          ?.unwrap()
          ?.then((response) => {
            if (!isEmpty(response)) {
              console.log('permissions response', response);
              dispatch(updateUserPermissions(response || []));
            }
          });
      }

      fetchWorkspaces()
        .unwrap()
        .then((response) => {
          const workspace = response?.[0];
          console.log('workspaces response : ', response);
          if (workspace) {
            console.log('updating workspace : ', workspace);
            dispatch(updateWorkspace(workspace));
          } else {
            console.log('going to unauthorized screen');
            navigate(SELLER_WEBAPP_ROUTES.ERROR_SCREEN);
          }
          getConfigAPI({
            workspaceId: String(sellerWorkspaceId),
            module: ConfigModule.CATALOGUE,
            rollback: false,
          })
            .unwrap()
            .then((response) => {
              dispatch(
                updateCatalogConfig(
                  response?.config.catalogueView ?? CatalogueView.ListView
                )
              );
            });
        });
    }
  }, [sellerWorkspaceId, token, userPermissions]);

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
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return (
    <Routes>
      {!isEmpty(workspace) && isAuthenticated && (
        <>
          <Route
            path={'/'}
            element={
              <Navigate
                to={SELLER_WEBAPP_ROUTES.ORDERS_LIST}
                replace
                state={{ from: location }}
              />
            }
          />
          <Route
            path={SELLER_WEBAPP_ROUTES.LOGIN}
            element={
              <Navigate
                to={SELLER_WEBAPP_ROUTES.ORDERS_LIST}
                replace
                state={{ from: location }}
              />
            }
          />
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
            path={SELLER_WEBAPP_ROUTES.SURVEY_FORM}
            element={<SurveyFormScreen />}
          >
            <Route path=":formId" element={<SurveyFormScreen />} />
          </Route>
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
        </>
      )}

      {/* Unauthorized/No route */}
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
          <Route
            path={'*'}
            element={
              <Navigate
                to={SELLER_WEBAPP_ROUTES.LOGIN}
                replace
                state={{ from: location }}
              />
            }
          />
        </>
      )}
    </Routes>
  );
};
