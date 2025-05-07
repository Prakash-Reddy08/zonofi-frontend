import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useLocation } from 'react-router-dom';
import { PrimarySidebarItem, PrimarySidebarKeys } from './types';

export const useGetSelectedSidebarKey = (
  sidebar: PrimarySidebarItem[]
): PrimarySidebarKeys => {
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  const currentPath = location.pathname;

  return (
    sidebar.find(({ activePaths }) =>
      activePaths?.some((path) => {
        if (typeof path === 'string') {
          return path.includes(currentPath);
        } else if (typeof path === 'function') {
          const reqPath = path(selectedPrincipalName);
          return reqPath.includes(currentPath);
        }
        return false;
      })
    )?.key || 'home'
  );
};
