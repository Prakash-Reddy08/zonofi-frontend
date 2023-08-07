import { SVGS } from '@zonofi/seller-components';
import { ALL_ROUTES } from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const customerSideBarList = (connectedPOD: string) => [
  {
    path: ALL_ROUTES.HOME_PAGE,
    name: 'Home',
    icon: SVGS.HomeIcon,
    component: HomeLayout,
  },
  {
    path: ALL_ROUTES.COMMUNICATION_BASE_ROUTE,
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
    sideHighlightPathKey: ALL_ROUTES.COMMUNICATION_BASE_ROUTE,
    disable: false,
  },
  {
    path: ALL_ROUTES.SELECT_PRINCIPAL_PAGE,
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
    name: connectedPOD === 'PharmConnet' ? 'Payments' : 'ZONO Money',
    icon:
      connectedPOD === 'PharmConnet'
        ? SVGS.PaymentsNavIcon
        : SVGS.ZonoMoneyIcon,
    disable: true,
  },
  {
    path: ALL_ROUTES.REPORTS_PAGE,
    name: 'Reports',
    icon: SVGS.ReportsIcon,
  },
];
