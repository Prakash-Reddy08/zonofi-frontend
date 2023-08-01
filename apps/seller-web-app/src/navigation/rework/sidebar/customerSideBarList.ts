import { SVGS } from '@zonofi/seller-components';
import { PHARMA_COMMUNICATION_ROUTES, PHARMA_ROUTES } from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const customerSideBarList = [
  //   {
  //     path: 'invite',
  //     name: 'Invite',
  //     icon: 'stream',
  //     component: OnboardingNavigator,
  //     layout: '/invite',
  //   },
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
    sideHighlightPathKey: PHARMA_ROUTES.COMMERCE_BASE_ROUTE,
    // disable: true,
  },
  {
    path: PHARMA_ROUTES.SELECT_PRINCIPAL_PAGE,
    name: 'Principal',
    icon: SVGS.PrincipalTabIcon,
    sideHighlightPathKey: '/admin/principal',
  },
  {
    path: 'sales',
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
