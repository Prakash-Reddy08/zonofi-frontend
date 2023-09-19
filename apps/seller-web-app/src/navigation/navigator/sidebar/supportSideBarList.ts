import { SVGS } from '@zonofi/seller-components';
import {
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  PERMISSIONS_LIST,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CFA_ROUTES,
} from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const supportSidebarList = [
  {
    path: ALL_ROUTES.SUPPORT_HOME_PAGE.path,
    name: 'Home',
    icon: SVGS.HomeIcon,
    layout: '/admin',
  },
  {
    path: ALL_ROUTES.SUPPORT_CUSTOMERS_LIST.path,
    name: 'Customers',
    icon: SVGS.HomeIcon,
    layout: '/admin',
  },
  {
    path: ALL_ROUTES.SUPPORT_REPORTS_LIST.path,
    name: 'Reports',
    icon: SVGS.HomeIcon,
    layout: '/admin',
  },
];
