import {
  NavigateFunctions,
  dispatch,
  getSelectedPrincipalAccount,
  useAppSelector,
  updateNavigateFunctions,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
  PHARMA_ROUTES_VARIABLES,
} from '@zonofi/shared';
import { useLocation, useNavigate } from 'react-router-dom';

export const useUpdateNavigateMethodsInStore = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const userType = useGetLoggedInUserType();
  const navigateFunctions: NavigateFunctions = {
    navigateToOrders: () => {
      if (userType === 'distributor') {
        return navigate(
          PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            PHARMA_ROUTES.ORDERS_LIST
        );
      } else if (userType === 'cfa') {
        return navigate(PHARMA_CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
      } else {
        return navigate(PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST);
      }
    },
    navigateToUploadOrderFromCreateOrderDropdown: () => {
      if (userType === 'distributor') {
        return navigate(
          PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            PHARMA_ROUTES.UPLOAD_ORDER
        );
      } else if (userType === 'cfa') {
        return navigate(
          PHARMA_CFA_COMMERCE_APP_ROUTES.UPLOAD_ORDER_SELECT_CUSTOMER,
          {
            state: { parentPath: location.pathname },
          }
        );
      }
    },
    navigateToManualOrderFromCreateOrderDropdown: () => {
      if (userType === 'distributor') {
        return navigate(
          PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            PHARMA_ROUTES.MANUAL_ORDER
        );
      } else if (userType === 'cfa') {
        return navigate(
          PHARMA_CFA_COMMERCE_APP_ROUTES.MANUAL_ORDER_SELECT_CUSTOMER,
          {
            state: { parentPath: location.pathname },
          }
        );
      }
    },
    navigateToCustomersManualOrder: () => {
      navigate(PHARMA_CFA_COMMERCE_APP_ROUTES.CUSTOMERS_MANUAL_ORDER);
    },
    navigateToCustomersUploadOrder: () => {
      navigate(PHARMA_CFA_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_ORDER);
    },
    navigateToCreateManualReturn: () => {
      if (userType === 'distributor') {
        return navigate(
          PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
            PHARMA_ROUTES.MANUAL_RETURN
        );
      } else if (userType === 'cfa') {
        return navigate(PHARMA_CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN, {
          state: { parentPath: location.pathname },
        });
      }
    },
  };

  dispatch(updateNavigateFunctions(navigateFunctions));
};
