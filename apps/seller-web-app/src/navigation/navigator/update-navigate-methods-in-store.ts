import {
  NavigateFunctions,
  dispatch,
  useAppSelector,
  updateNavigateFunctions,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
} from '@zonofi/shared';
import { useLocation, useNavigate } from 'react-router-dom';

export const useUpdateNavigateMethodsInStore = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getPrincipalWorkspaceDetails
  ).spaceName;
  const userType = useGetLoggedInUserType();
  const navigateFunctions: NavigateFunctions = {
    navigateToOrders: () => {
      if (userType === 'distributor') {
        return navigate(
          ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            ALL_ROUTES.ORDERS_LIST
        );
      } else if (userType === 'cfa') {
        return navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
      } else {
        return navigate(PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST);
      }
    },
    navigateToUploadOrderFromCreateOrderDropdown: () => {
      if (userType === 'distributor') {
        return navigate(
          ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            ALL_ROUTES.UPLOAD_ORDER
        );
      } else if (userType === 'cfa') {
        return navigate(CFA_COMMERCE_APP_ROUTES.UPLOAD_ORDER_SELECT_CUSTOMER, {
          state: { parentPath: location.pathname },
        });
      }
    },
    navigateToManualOrderFromCreateOrderDropdown: () => {
      if (userType === 'distributor') {
        return navigate(
          ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            ALL_ROUTES.MANUAL_ORDER
        );
      } else if (userType === 'cfa') {
        return navigate(CFA_COMMERCE_APP_ROUTES.MANUAL_ORDER_SELECT_CUSTOMER, {
          state: { parentPath: location.pathname },
        });
      }
    },
    navigateToCustomersManualOrder: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_MANUAL_ORDER);
    },
    navigateToCustomersUploadOrder: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_ORDER);
    },
    navigateToCreateManualReturn: () => {
      if (userType === 'distributor') {
        return navigate(
          ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            ALL_ROUTES.MANUAL_RETURN
        );
      } else if (userType === 'cfa') {
        return navigate(CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN_SELECT_CUSTOMER, {
          state: { parentPath: location.pathname },
        });
      }
    },
    navigateToCustomerCreateManualReturn: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN);
    },
    navigateToCreateUploadReturn: () => {
      if (userType === 'distributor') {
        return navigate(
          ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            ALL_ROUTES.UPLOAD_RETURN
        );
      } else if (userType === 'cfa') {
        return navigate(CFA_COMMERCE_APP_ROUTES.UPLOAD_RETURN_SELECT_CUSTOMER, {
          state: { parentPath: location.pathname },
        });
      }
    },
    navigateToCustomerCreateUploadReturn: () => {
      navigate(CFA_COMMERCE_APP_ROUTES.UPLOAD_RETURN);
    },
  };

  dispatch(updateNavigateFunctions(navigateFunctions));
};
