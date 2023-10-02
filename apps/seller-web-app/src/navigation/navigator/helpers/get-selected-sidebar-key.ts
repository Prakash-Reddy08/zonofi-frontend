import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { useLocation } from 'react-router-dom';
import { sideBarLeft } from '../sidebar-left/sidebar-left-list/sidebar-left';

export const useGetSelectedSidebarKey = () => {
  const location = useLocation();
  const loggedInUser = useGetLoggedInUserType();
  const leftSidebarList = sideBarLeft(loggedInUser);

  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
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
