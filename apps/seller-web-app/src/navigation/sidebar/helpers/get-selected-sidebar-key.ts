import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useLocation } from 'react-router-dom';
import { PrimarySidebarItem, SellerPrimarySidebarKeys } from './types';

const SellerKeyValues = Object.values(SellerPrimarySidebarKeys);

export const useGetSelectedSidebarKey = (
  sidebar: PrimarySidebarItem[]
): SellerPrimarySidebarKeys => {
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const loggedInUser = useGetLoggedInUserType();

  const currentPath = location.pathname;
  const splitLocation = currentPath.split('/');

  const sellerSidebar = sidebar.filter(
    (item): item is PrimarySidebarItem & { key: SellerPrimarySidebarKeys } =>
      SellerKeyValues.includes(item.key as SellerPrimarySidebarKeys)
  );

  if (
    splitLocation[2] === 'cfa-reports' ||
    splitLocation[2] === 'customer-reports'
  ) {
    return SellerPrimarySidebarKeys.Reports;
  }
  if (splitLocation[2] === 'principal') {
    return SellerPrimarySidebarKeys.Principals;
  }
  if (loggedInUser !== 'distributor') {
    if (
      [
        'orders',
        'returns',
        'ledgers',
        'payments',
        'ai-agent',
        'segments',
        'segment',
        'grow-dashboard',
        'turnover-schemes',
      ].includes(splitLocation[2])
    ) {
      return SellerPrimarySidebarKeys.Sales;
    }
  }

  return (
    sellerSidebar.find(({ activePaths }) =>
      activePaths?.some((path) => {
        const reqPath =
          typeof path === 'string' ? path : path(selectedPrincipalName);
        return currentPath === reqPath;
      })
    )?.key || SellerPrimarySidebarKeys.Home
  );
};
