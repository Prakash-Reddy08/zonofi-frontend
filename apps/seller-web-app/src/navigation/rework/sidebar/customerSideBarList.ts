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
    path: 'communication',
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
    disable: true,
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
