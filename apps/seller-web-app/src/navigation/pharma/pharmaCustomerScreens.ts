import { SVGS } from '@zonofi/seller-components';
import {
  PHARMA_COMMUNICATION_ROUTES,
  PHARMA_CUSTOMER_ROUTES,
} from '@zonofi/shared';
import { HomeLayout } from '../../screens';

export const pharmaCustomerScreens = [
  //   {
  //     path: 'invite',
  //     name: 'Invite',
  //     icon: 'stream',
  //     component: OnboardingNavigator,
  //     layout: '/invite',
  //   },
  {
    path: PHARMA_CUSTOMER_ROUTES.HOME_PAGE,
    name: 'Home',
    icon: SVGS.HomeIcon,
    component: HomeLayout,
    layout: '/admin',
  },
  {
    path: 'communication',
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
  },
  {
    path: PHARMA_CUSTOMER_ROUTES.SELECT_PRINCIPAL_PAGE,
    name: 'Principal',
    icon: SVGS.PrincipalTabIcon,
    sideHighlightPathKey: '/admin/principal',
    layout: '/admin',
  },
  {
    path: 'sales',
    name: 'Sales',
    icon: SVGS.SalesTabIcon,
    layout: '/admin',
  },
  {
    path: 'payments',
    name: 'ZONO Money',
    icon: SVGS.ZonoMoneyIcon,
    layout: '/admin',
  },
  {
    path: PHARMA_CUSTOMER_ROUTES.REPORTS_PAGE,
    name: 'Reports',
    icon: SVGS.ReportsIcon,
  },
];
