import { SVGS } from '@zonofi/seller-components';
import {
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  getZonoMoneyRoute,
  PERMISSIONS_LIST,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
} from '@zonofi/shared';
import { CustomerLeftSidebarKeys } from '../../primary-sidebar/side-bar-types';
import { FunctionComponent, SVGProps } from 'react';

export interface SidebarRightItem {
  pathMethod?: any;
  path?: string;
  permissions: string[];
  displayText: string;
  iconHighlightPaths?: [];
  visible?: boolean;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>; // Adjust the type of 'icon' accordingly based on SVGS
}

type SidebarRightMap = {
  [key in CustomerLeftSidebarKeys]: SidebarRightItem[];
};

const mapValueForPrinipalsAndHome: SidebarRightItem[] = [
  {
    path: ALL_ROUTES.THREAD_BASE_ROUTE.path,
    displayText: 'Threads',
    permissions: [],
    icon: SHARED_SVGS.threadsSideBarIcon,
  },
  {
    path: ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
    displayText: 'Channels',
    permissions: [],
    icon: SHARED_SVGS.channelsSideBarIcon,
  },
  {
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions,
    displayText: 'Orders',
    icon: SVGS.OrdersTabIcon,
  },
  {
    pathMethod: ALL_ROUTES.INVOICES_LIST_COMMERCE.method,
    displayText: 'Invoices',
    icon: SVGS.InvoiceTabIcon,
    permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
  },
  {
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.PAYMENTS_LIST.method,
    displayText: 'Payments',
    icon: SVGS.PaymentsIcon,
    permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
  },
  {
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method,
    displayText: 'Ledger',
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions,
    icon: SVGS.LedgerTabIcon,
  },
  {
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
    displayText: 'Products',
    icon: SVGS.ProductsTabIcon,
  },
  {
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.permissions,
    displayText: 'Schemes',
    icon: SVGS.SchemesIcon,
  },
  {
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.permissions,
    displayText: 'Returns',
    icon: SHARED_SVGS.sidebarReturnsIcon,
  },
];

export const sidebarRightCustomerMap: SidebarRightMap = {
  principals: mapValueForPrinipalsAndHome,
  home: mapValueForPrinipalsAndHome,
  sales: [
    {
      displayText: 'Payments',
      permissions: [],
      icon: SVGS.PaymentsNavIcon,
      path: getZonoMoneyRoute(
        ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
        ALL_ROUTES.DAYBOOK_DETAILS.path
      ),
    },
    // {
    //   displayText: 'Reports',
    //   permissions: [],
    //   icon: SVGS.ReportsIcon,
    // },
  ],
  reports: [
    {
      displayText: 'Dashboard',
      permissions: [],
      icon: SVGS.Dashboard,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.REPORTS_LIST,
    },
    // {
    //   displayText: 'OTIF',
    //   permissions: [],
    //   icon: SVGS.OtipIcon,
    //   path: '',
    // },
    // {
    //   displayText: 'Stock & Sales',
    //   permissions: [],
    //   icon: SVGS.StocksIcon,
    //   path: '',
    // },
  ],
  settings: [
    {
      displayText: 'Account',
      permissions: [],
      icon: SHARED_SVGS.sidebarMyAccountIcon,
      path: ALL_ROUTES.FIRM_DETAILS.path,
    },
    {
      displayText: 'Team',
      permissions: [],
      icon: SHARED_SVGS.sidebarTeamIcon,
      path: ALL_ROUTES.TEAM_INVITES_LIST.path,
    },
    {
      displayText: 'GST Portal',
      permissions: [],
      icon: SHARED_SVGS.sidebarGstPortalIcon,
      path: ALL_ROUTES.CREDENTIALS.path,
    },
    {
      displayText: 'Payments',
      permissions: [],
      icon: SHARED_SVGS.sidebarPaymentsIcon,
      path: ALL_ROUTES.PAYMENTS.path,
    },
    {
      displayText: 'Notification',
      permissions: [],
      icon: SHARED_SVGS.sidebarNotificationIcon,
      path: ALL_ROUTES.NOTIFICATIONS.path,
    },
    {
      displayText: 'Config Settings',
      permissions: [],
      icon: SHARED_SVGS.ConfigIconSVG,
      path: ALL_ROUTES.WORKSPACE_SETTINGS.path,
    },
    {
      displayText: 'Import History',
      permissions: [],
      icon: SHARED_SVGS.sidebarImportIcon,
      path: ALL_ROUTES.IMPORTS.path,
    },
  ],
};
