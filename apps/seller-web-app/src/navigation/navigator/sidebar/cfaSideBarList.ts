import { SVGS } from '@zonofi/seller-components';
import {
  CFA_COMMERCE_APP_ROUTES,
  CFA_ROUTES,
  ALL_ROUTES,
} from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const cfaSideBarList = [
  {
    path: ALL_ROUTES.HOME_PAGE.path,
    name: 'Home',
    icon: SVGS.HomeIcon,
    layout: '/admin',
  },
  {
    path: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
    sideHighlightPathKey: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
    disable: false,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    name: 'Products',
    icon: SVGS.ProductsTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST,
    name: 'Schemes',
    icon: SVGS.SchemesTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    name: 'Customers',
    icon: SVGS.CustomersTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.ORDERS_LIST,
    name: 'Orders',
    icon: SVGS.OrdersTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.RETURNS_LIST,
    name: 'Returns',
    icon: SVGS.OrdersTabIcon,
  },
  {
    name: 'Invoices',
    icon: SVGS.InvoiceTabIcon,
  },
  {
    name: 'Ledger',
    icon: SVGS.LedgerTabIcon,
  },
  {
    path: CFA_ROUTES.REPORTS_PAGE,
    name: 'Reports',
    icon: SVGS.ReportsIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST,
    name: 'Divisions',
    icon: SVGS.DivisionsTabIcon,
  },
];
