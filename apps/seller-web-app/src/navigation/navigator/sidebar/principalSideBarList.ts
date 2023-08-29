import { SVGS } from '@zonofi/seller-components';
import { PRINCIPAL_COMMERCE_APP_ROUTES, ALL_ROUTES } from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const principalSideBarList = [
  {
    path: ALL_ROUTES.HOME_PAGE.path,
    name: 'Home',
    icon: SVGS.HomeIcon,
    component: HomeLayout,
  },
  {
    path: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
    sideHighlightPathKey: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
    disable: false,
  },
  {
    path: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    name: 'Sales',
    icon: SVGS.SalesTabIcon,
    layout: '/admin',
  },
  {
    path: 'payments',
    name: 'Payments',
    icon: SVGS.PaymentsNavIcon,
    disable: true,
  },
  {
    path: ALL_ROUTES.REPORTS_PAGE.path,
    name: 'Reports',
    icon: SVGS.ReportsIcon,
  },
];
