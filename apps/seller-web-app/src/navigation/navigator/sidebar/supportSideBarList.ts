import { SVGS } from '@zonofi/seller-components';
import { ALL_ROUTES } from '@zonofi/shared';

export const supportSidebarList = [
  {
    path: ALL_ROUTES.SUPPORT_HOME_PAGE.path,
    name: 'Home',
    icon: SVGS.HomeIcon,
    layout: '/admin',
    disabled: true,
  },
  // {
  //   path: ALL_ROUTES.SUPPORT_CUSTOMERS_LIST.path,
  //   name: 'Customers',
  //   icon: SVGS.CustomersSideBarIcon,
  //   layout: '/admin',
  // },
  // {
  //   path: ALL_ROUTES.SUPPORT_REPORTS_LIST.path,
  //   name: 'Reports',
  //   icon: SVGS.ReportsSideBarIcon,
  //   layout: '/admin',
  //   disabled: true,
  // },
];
