import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useLocation } from 'react-router-dom';
import { PrimarySidebarItem, SellerPrimarySidebarKeys } from './types';

export const useGetSelectedSidebarKey = (
  sidebar: PrimarySidebarItem[]
): SellerPrimarySidebarKeys => {
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  const currentPath = location.pathname;
  const splitLocation = currentPath.split('/');

  return (
    sidebar.find(({ activePaths }) =>
      activePaths?.some((path) => {
        const reqPath =
          typeof path === 'string' ? path : path(selectedPrincipalName);
        return (
          currentPath.includes(reqPath) || reqPath.includes(splitLocation[2])
        );
      })
    )?.key || 'home'
  );
};
