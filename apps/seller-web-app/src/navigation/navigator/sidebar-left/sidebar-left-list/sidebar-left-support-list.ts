import { ALL_ROUTES, SHARED_SVGS, SUPPORT_USER_ROUTES } from '@zonofi/shared';
import { SupportLeftSidebarKeys } from '../../primary-sidebar/side-bar-types';
import { MutableRefObject } from 'react';
import { DtTourSidebarLeftRefs } from '../../base-layout/base-layout-new';

interface SidebarItem {
  displayText: string;
  icon: any; // Adjust the type of 'icon' accordingly based on SHARED_SVGS
  iconHighlightPaths?: any[]; // Adjust the type of 'iconHighlightPaths' accordingly
  key: SupportLeftSidebarKeys;
  path?: any;
  dynamicPath?: any;
  dynamicIconHighlightPaths?: any[]; // Adjust the type of 'iconHighlightPaths' accordingly
  tourRef?: MutableRefObject<any>;
}

export const getSidebarLeftSupportList = () => {
  const sideBarLeftSupportList: SidebarItem[] = [
    {
      displayText: '',
      icon: SHARED_SVGS.SidebarHomeIcon,
      iconHighlightPaths: [],
      key: 'home',
      path: ALL_ROUTES.HOME_PAGE.path,
    },
    {
      displayText: 'Customers',
      icon: SHARED_SVGS.CustomersSideBarIcon,
      path: SUPPORT_USER_ROUTES.CUSTOMERS_LIST,
      iconHighlightPaths: [SUPPORT_USER_ROUTES.CUSTOMERS_LIST],
      key: 'customers',
    },
  ];

  return sideBarLeftSupportList;
};
