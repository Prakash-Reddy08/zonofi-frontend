import React, { useEffect } from 'react';
import {
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import { defaultDateRangeValue, SELLER_WEBAPP_ROUTES } from '@zonofi/zotok-app';
import {
  ActiveCustomersScreen,
  AddProductScreen,
  CustomerDetailsScreen,
  OrderDetailsScreen,
  OrderListScreen,
  SurveyFormScreen,
  UnauthorizedScreen,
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
} from '@zonofi/zono-money-store';

export const AppNavigator: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryToken = searchParams.get('token');
  const sellerWorkspaceId = searchParams.get('sellerWorkspaceId');
  const teamMemberId = searchParams.get('teamMemberId');
  const customerId = searchParams.get('customerId');
  const token = useAppSelector(getToken);
  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();

  const clearParams = () => {
    navigate(location.pathname, { replace: true });
  };

  useEffect(() => {
    if (queryToken) {
      dispatch(OnGuestUserAuthenticated(queryToken));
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
    if (token && sellerWorkspaceId) {
      fetchWorkspaces()
        .unwrap()
        .then((response) => {
          const workspace = response.find((x) => x.id === sellerWorkspaceId);
          if (workspace) {
            dispatch(updateWorkspace(workspace));
          } else {
            navigate(SELLER_WEBAPP_ROUTES.ERROR_SCREEN);
          }
        });
    }
  }, [sellerWorkspaceId, token]);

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
      {workspaces.isSuccess && (
        <>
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
          <Route
            path={SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST}
            element={<OrderListScreen />}
          />
          <Route
            path={SELLER_WEBAPP_ROUTES.DRAFT_ORDERS_LIST}
            element={<OrderListScreen />}
          />
          <Route
            path={SELLER_WEBAPP_ROUTES.FULFILLED_ORDERS_LIST}
            element={<OrderListScreen />}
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
            path={SELLER_WEBAPP_ROUTES.SURVEY_FORM}
            element={<SurveyFormScreen />}
          >
            <Route path=":formId" element={<SurveyFormScreen />} />
          </Route>
        </>
      )}

      {/* Unauthorized/No route */}
      <Route
        path={SELLER_WEBAPP_ROUTES.ERROR_SCREEN}
        element={<UnauthorizedScreen />}
      />
      <Route path={'*'} element={<UnauthorizedScreen />} />
    </Routes>
  );
};
