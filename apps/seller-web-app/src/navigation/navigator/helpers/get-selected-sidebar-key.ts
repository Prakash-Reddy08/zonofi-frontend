import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useLocation } from 'react-router-dom';
import { sideBarLeft } from '../sidebar-left/sidebar-left-list/sidebar-left';
import { ALL_ROUTES } from '@zonofi/shared';

export const useGetSelectedSidebarKey = () => {
  const location = useLocation();
  const loggedInUser = useGetLoggedInUserType();
  const leftSidebarList = sideBarLeft(loggedInUser);

  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  const splitLocation = location.pathname.split('/');
  
  if (splitLocation[2] === 'cfa-reports' || splitLocation[2] === 'customer-reports') {
    return 'reports'
  }
  if (splitLocation[2] === 'principal') {
    return 'principals';
  }
  if (loggedInUser === 'principal' || loggedInUser === 'cfa' || loggedInUser === 'sales') {
    if (
      ['orders', 'returns', 'ledgers', 'payments'].includes(splitLocation[2])
    ) {
      return 'sales';
    }
  }
  if (
    loggedInUser === 'distributor' &&
    (location.pathname === ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path ||
      location.pathname === ALL_ROUTES.THREAD_BASE_ROUTE.path)
  ) {
    return 'principals';
  }
  //@ts-ignore
  return leftSidebarList.find((item) => {
    const { iconHighlightPaths, dynamicIconHighlightPaths } = item;
    if (iconHighlightPaths && iconHighlightPaths.includes(location.pathname)) {
      return true;
    }

    if (dynamicIconHighlightPaths) {
      const highlightedPathList = dynamicIconHighlightPaths.map((item) =>
        item(selectedPrincipalName)
      );
      if (highlightedPathList.includes(location.pathname)) return true;
    }
  })?.key;
};
