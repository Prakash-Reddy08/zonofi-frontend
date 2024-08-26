import { SVGS } from '@zonofi/seller-components';
import { ALL_ROUTES, PRINCIPAL_COMMERCE_APP_ROUTES, getZonoMoneyRoute } from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const customerSideBarList = (connectedPOD: string) => [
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
    path: ALL_ROUTES.THREAD_BASE_ROUTE.path,
    name: 'Threads',
    icon: SVGS.ThreadsIcon,
    sideHighlightPathKey: ALL_ROUTES.THREAD_BASE_ROUTE.path,
    disable: false,
  },
  {
    path: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.path,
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
    path: getZonoMoneyRoute(
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.DAYBOOK_DETAILS.path
    ),
    name: connectedPOD === 'pharmConnect' ? 'Payments' : 'ZONO Money',
    icon:
      connectedPOD === 'pharmConnect'
        ? SVGS.PaymentsNavIcon
        : SVGS.ZonoMoneyIcon,
  },
  {
    path: PRINCIPAL_COMMERCE_APP_ROUTES.REPORTS_LIST,
    name: 'Reports',
    icon: SVGS.ReportsIcon,
  },
];
