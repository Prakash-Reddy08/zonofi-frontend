import { SVGS } from '@zonofi/seller-components';
import {
  CFA_COMMERCE_APP_ROUTES,
  CFA_ROUTES,
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PERMISSIONS_LIST,
} from '@zonofi/shared';

export const cfaSideBarList = [
  {
    path: ALL_ROUTES.HOME_PAGE.path,
    name: 'Home',
    icon: SVGS.HomeIcon,
    layout: '/admin',
  },
  {
    path: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
    permissions: PERMISSIONS_LIST.CHANNELS.permissions,
    name: 'Channels',
    icon: SVGS.ChannelsIcon,
    sideHighlightPathKey: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
    disable: false,
  },
  {
    path: ALL_ROUTES.THREAD_BASE_ROUTE.path,
    permissions: PERMISSIONS_LIST.THREADS.permissions,
    name: 'Threads',
    icon: SVGS.ThreadsIcon,
    sideHighlightPathKey: ALL_ROUTES.THREAD_BASE_ROUTE.path,
    disable: false,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
    name: 'Products',
    icon: SVGS.ProductsTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.permissions,

    name: 'Schemes',
    icon: SVGS.SchemesTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    permissions: PERMISSIONS_LIST.CUSTOMERS_LIST.permissions,
    name: 'Customers',
    icon: SVGS.CustomersTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.ORDERS_LIST,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions,
    name: 'Orders',
    icon: SVGS.OrdersTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.RETURNS_LIST,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.permissions,
    name: 'Returns',
    icon: SVGS.OrdersTabIcon,
  },
  {
    path: ALL_ROUTES.INVOICES_LIST_CFA,
    name: 'Invoices',
    icon: SVGS.InvoiceTabIcon,
    permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.INVOICES_LIST,
    name: 'Payments',
    icon: SVGS.PaymentsIcon,
    permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.LEDGERS_CUSTOMERS_LIST,
    name: 'Ledger',
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions,
    icon: SVGS.LedgerTabIcon,
  },
  {
    path: CFA_ROUTES.REPORTS_PAGE,
    name: 'Reports',
    permissions: PERMISSIONS_LIST.REPORTS_LIST.permissions,
    icon: SVGS.ReportsIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST,
    permissions: PERMISSIONS_LIST.DIVISIONS_LIST.permissions,
    name: 'Divisions',
    icon: SVGS.DivisionsTabIcon,
  },
];
