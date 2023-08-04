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
    path: 'communication',
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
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
