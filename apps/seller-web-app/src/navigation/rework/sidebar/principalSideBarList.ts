import { SVGS } from '@zonofi/seller-components';
import {
  PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
} from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const principalSideBarList = [
  {
    path: PHARMA_ROUTES.HOME_PAGE,
    name: 'Home',
    icon: SVGS.HomeIcon,
    component: HomeLayout,
  },
  {
    path: PHARMA_ROUTES.COMMUNICATION_BASE_ROUTE,
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
    sideHighlightPathKey: PHARMA_ROUTES.COMMUNICATION_BASE_ROUTE,
    disable: false,
  },
  {
    path: PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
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
    path: PHARMA_ROUTES.REPORTS_PAGE,
    name: 'Reports',
    icon: SVGS.ReportsIcon,
  },
];
