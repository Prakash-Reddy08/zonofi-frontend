import { SVGS } from '@zonofi/seller-components';
import {
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  getZonoMoneyRoute,
  PERMISSIONS_LIST,
  PRINCIPAL_COMMERCE_ROUTES_VARIABLES,
} from '@zonofi/shared';
import { HomeLayout } from '../../../screens';

export const customerSideBarList = (connectedPOD: string) => [
  {
    path: ALL_ROUTES.HOME_PAGE.path,
    name: 'Home',
    icon: SVGS.HomeIconNew,
    component: HomeLayout,
  },
  // {
  //   path: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
  //   name: 'Channels',
  //   icon: SVGS.ChannelsIcon,
  //   sideHighlightPathKey: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
  //   disable: false,
  // },
  {
    path: (path) => CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(path),
    type: 'dynamic',
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
    name: 'Products',
    icon: SVGS.ProductsTabIcon,
  },
  {
    path: CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.permissions,

    name: 'Schemes',
    icon: SVGS.SchemesIcon,
    type: 'dynamic',
  },

  {
    path: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions,
    name: 'Orders',
    icon: SVGS.OrdersTabIcon,
    type: 'dynamic',
  },
  {
    path: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.permissions,
    name: 'Returns',
    icon: SVGS.OrdersTabIcon,
    type: 'dynamic',
  },
  {
    path: ALL_ROUTES.INVOICES_LIST_COMMERCE.method,
    name: 'Invoices',
    icon: SVGS.InvoiceTabIcon,
    permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
    type: 'dynamic',
  },
  {
    path: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method,
    name: 'Ledger',
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions,
    icon: SVGS.LedgerTabIcon,
    type: 'dynamic',
  },

  // {
  //   path: ALL_ROUTES.SELECT_PRINCIPAL_PAGE.path,
  //   name: 'Principal',
  //   icon: SVGS.PrincipalTabIcon,
  //   sideHighlightPathKey: '/admin/principal',
  // },
  {
    path: 'sales',
    name: 'Sales',
    icon: SVGS.SalesTabIcon,
    layout: '/admin',
  },
  // {
  //   path: getZonoMoneyRoute(
  //     ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
  //     ALL_ROUTES.DAYBOOK_DETAILS.path
  //   ),
  //   name: connectedPOD === 'pharmConnect' ? 'Payments' : 'ZONO Money',
  //   icon:
  //     connectedPOD === 'pharmConnect'
  //       ? SVGS.PaymentsNavIcon
  //       : SVGS.ZonoMoneyIcon,
  // },
  {
    path: ALL_ROUTES.REPORTS_PAGE.path,
    name: 'Reports',
    icon: SVGS.ReportsIcon,
  },
];
