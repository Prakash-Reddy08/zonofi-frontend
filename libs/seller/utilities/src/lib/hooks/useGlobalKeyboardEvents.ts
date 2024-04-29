import {
  dispatch,
  getSelectedPrincipalAccount,
  updateSearchActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '../functions';
import { NavigateFunction, useNavigate } from 'react-router-dom';
import { ALL_ROUTES, CUSTOMER_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const useGlobalKeyboardEvents = (navigate: NavigateFunction) => {
  const loggedInUserType = useGetLoggedInUserType();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  )?.spaceName;

  const globalKeydownHandler = (event: KeyboardEvent) => {
    if (loggedInUserType === 'distributor' && selectedPrincipalName) {
      if (event.altKey && event.key === 's') {
        dispatch(updateSearchActive(true));
      }
      if (event.altKey && event.key === 'h') {
        navigate(ALL_ROUTES.HOME_PAGE.path);
      }
      if (event.altKey && event.key === 'p') {
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(
            selectedPrincipalName
          )
        );
      }
      if (event.altKey && event.key === 'c') {
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method(
            selectedPrincipalName
          )
        );
      }
      if (event.altKey && event.key === 'o') {
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(selectedPrincipalName)
        );
      }
      if (event.altKey && event.key === 'r') {
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method(
            selectedPrincipalName
          )
        );
      }
      if (event.altKey && event.key === 'i') {
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_LIST.method(
            selectedPrincipalName
          )
        );
      }
      if (event.altKey && event.key === 'l') {
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method(
            selectedPrincipalName
          )
        );
      }
    }
  };
  return globalKeydownHandler;
};
