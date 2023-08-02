import { SVGS } from '@zonofi/seller-components';
import {
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_CFA_ROUTES,
  PHARMA_ROUTES,
} from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const cfaSideBarList = [
  // {
  //   path: 'invite',
  //   name: 'Invite',
  //   icon: 'stream',
  //   component: OnboardingNavigator,
  //   layout: '/invite',
  // },
  {
    path: PHARMA_ROUTES.HOME_PAGE,
    name: 'Home',
    icon: SVGS.HomeIcon,
    layout: '/admin',
  },
  {
    // path: PHARMA_ROUTES.COMMUNICATION_BASE_ROUTE,
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
    // component: CommunicationWebAppScreen,
    layout: '/admin',
    sideHighlightPathKey: '/admin/principal',
  },
  {
    path: PHARMA_CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    name: 'Products',
    icon: SVGS.ProductsTabIcon,
  },
  {
    path: PHARMA_CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST,
    name: 'Schemes',
    icon: SVGS.SchemesTabIcon,
  },
  {
    path: PHARMA_CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    name: 'Customers',
    icon: SVGS.CustomersTabIcon,
  },
  {
    path: PHARMA_CFA_COMMERCE_APP_ROUTES.ORDERS_LIST,
    name: 'Orders',
    icon: SVGS.OrdersTabIcon,
  },
  {
    path: PHARMA_CFA_COMMERCE_APP_ROUTES.RETURNS_LIST,
    name: 'Returns',
    icon: SVGS.OrdersTabIcon,
  },
  {
    // path: PHARMA_CFA_ROUTES.INVOICES_LIST,
    name: 'Invoices',
    icon: SVGS.InvoiceTabIcon,
  },
  {
    // path: PHARMA_CFA_ROUTES.LEDGERS_LIST,
    name: 'Ledger',
    icon: SVGS.LedgerTabIcon,
  },
  {
    path: PHARMA_CFA_ROUTES.REPORTS_PAGE,
    name: 'Reports',
    icon: SVGS.ReportsIcon,
  },
  {
    path: PHARMA_CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST,
    name: 'Divisions',
    icon: SVGS.DivisionsTabIcon,
  },
];
