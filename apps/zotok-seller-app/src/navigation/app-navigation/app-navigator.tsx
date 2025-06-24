import React, { useEffect } from 'react';
import {
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import { SELLER_WEBAPP_ROUTES } from '@zonofi/zotok-app';
import {
  ActiveCustomersScreen,
  CustomerDetailsScreen,
  OrderListScreen,
  SurveyFormScreen,
  UnauthorizedScreen,
} from '../../screens';
import {
  dispatch,
  OnGuestUserAuthenticated,
  updateCustomerId,
  updateSellerWorkspaceId,
  updateTeamMemberId,
} from '@zonofi/zono-money-store';

export const AppNavigator: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const sellerWorkspaceId = searchParams.get('sellerWorkspaceId');
  const teamMemberId = searchParams.get('teamMemberId');
  const customerId = searchParams.get('customerId');

  const clearParams = () => {
    navigate(location.pathname, { replace: true });
  };

  useEffect(() => {
    if (token) {
      dispatch(OnGuestUserAuthenticated(token));
    }
    if (sellerWorkspaceId) {
      dispatch(updateSellerWorkspaceId(sellerWorkspaceId));
    }
    if (teamMemberId) {
      dispatch(updateTeamMemberId(teamMemberId));
    }
    if (customerId) {
      dispatch(updateCustomerId(customerId));
    }
    clearParams();
  }, [token, sellerWorkspaceId, teamMemberId, customerId]);

  return (
    <Routes>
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
      <Route
        path={SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST}
        element={<OrderListScreen />}
      />
      <Route
        path={SELLER_WEBAPP_ROUTES.DRAFT_ORDERS_LIST}
        element={<OrderListScreen />}
      />
      <Route
        path={SELLER_WEBAPP_ROUTES.SURVEY_FORM}
        element={<SurveyFormScreen />}
      >
        <Route path=":formId" element={<SurveyFormScreen />} />
      </Route>
      <Route path={'*'} element={<UnauthorizedScreen />} />
    </Routes>
  );
};
