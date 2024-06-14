import { SVGS } from '@zonofi/seller-components';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';

export const supportSidebarList = [
  {
    // path: ALL_ROUTES.SUPPORT_HOME_PAGE.path,
    name: 'Home',
    icon: SHARED_SVGS.SidebarHomeIconComponent,
    layout: '/admin',
    disabled: true,
  },
  {
    path: ALL_ROUTES.SUPPORT_CUSTOMERS_LIST.path,
    name: 'Customers',
    icon: SHARED_SVGS.CustomersSideBarIcon,
    layout: '/admin',
  },
  {
    // path: ALL_ROUTES.SUPPORT_REPORTS_LIST.path,
    name: 'Reports',
    icon: SHARED_SVGS.reportsSideBarIcon,
    layout: '/admin',
    disabled: true,
  },
];
