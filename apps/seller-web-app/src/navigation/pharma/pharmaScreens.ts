import { PHARMA_CUSTOMER_ROUTES } from '@zonofi/shared';
import {
  HelpLayout,
  AddChannelLayout,
  ImportLayout,
  OrdersAppWebView,
  ClaimsAppWebView,
  BatchLogsLayout,
  ChequeBookPartyListLayout,
  ChequeBookPartyLedgerDetails,
  LoginOnBehalfLayout,
  ThreadsLayout,
  HomeLayout,
  ReportsLayout,
  GSTNReportsLayout,
  ChatsLayout,
  CommunicationWebAppScreen,
  SalesInvoicesLayout,
  CommerceWebApp,
} from '../../screens';
import { SVGS } from '@zonofi/seller-components';
import PaymentsNavigator from '../stacks/PaymentsNavigator';

export const screens = (isCfa: boolean) =>
  isCfa
    ? []
    : [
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
          // component: PrincipalNavigator,
          layout: '/admin',
        },
        {
          path: 'sales',
          name: 'Sales',
          icon: SVGS.SalesTabIcon,
          // component: SalesNavigator,
          layout: '/admin',
        },
        {
          path: 'payments',
          name: 'ZONO Money',
          icon: SVGS.ZonoMoneyIcon,
          // component: PaymentsNavigator,
          layout: '/admin',
        },
        {
          path: PHARMA_CUSTOMER_ROUTES.REPORTS_PAGE,
          name: 'Reports',
          icon: SVGS.ReportsIcon,
        },
      ];
