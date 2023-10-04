import {
  getKycStatus,
  getSelectedPrincipalAccount,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { useLocation } from 'react-router-dom';
import { sideBarLeft } from '../sidebar-left/sidebar-left-list/sidebar-left';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { SidebarRightItem } from '../sidebar-right/sidebar-right-map/sidebar-right-customer-map';

export const useGetSelectedSidebarKey = () => {
  const location = useLocation();
  const loggedInUser = useGetLoggedInUserType();
  const leftSidebarList = sideBarLeft(loggedInUser);

  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  console.log(location.pathname.split('/'), 'I am the location');

  const splitLocation = location.pathname.split('/');

  if (splitLocation[2] === 'principal') {
    return 'principals';
  }
  if (loggedInUser === 'principal' || loggedInUser === 'cfa') {
    if (['orders', 'returns', 'ledgers'].includes(splitLocation[2])) {
      return 'sales';
    }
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

export const useGetFilteredSideBarKey = (settings: SidebarRightItem[]) => {
  const loggedInUser = useGetLoggedInUserType();
  const workspace = useAppSelector(getWorkspace);
  const kycStatus = useAppSelector(getKycStatus);
  const connectedPOD = useGetConnectedPOD();
  const isApproved = kycStatus === 'APPROVED';

  return settings?.filter((item) => {
    if (item?.displayText === 'GST Portal') {
      return workspace?.isSeller && item;
    } else if (item?.displayText === 'Payments') {
      return isApproved && item;
    } else if (item?.displayText === 'Import History') {
      return connectedPOD.pod !== 'pharmConnect' && item;
    } else {
      return item;
    }
  });
};
