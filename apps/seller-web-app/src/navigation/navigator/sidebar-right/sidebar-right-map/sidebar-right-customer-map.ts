import { SVGS } from '@zonofi/seller-components';
import {
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PERMISSIONS_LIST,
  SHARED_SVGS,
} from '@zonofi/shared';
import { CustomerLeftSidebarKeys } from '../../primary-sidebar/side-bar-types';

interface SidebarRightItem {
  pathMethod?: string;
  path?: string;
  permissions: string[];
  displayText: string;
  iconHighlightPaths?: [];
  icon: any; // Adjust the type of 'icon' accordingly based on SVGS
}

type SidebarRightMap = {
  [key in CustomerLeftSidebarKeys]: SidebarRightItem[];
};

const mapValueForPrinipalsAndHome: SidebarRightItem[] = [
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
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions,
    displayText: 'Orders',
    icon: SVGS.OrdersTabIcon,
  },
  {
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.permissions,
    displayText: 'Returns',
    icon: SVGS.OrdersTabIcon,
  },
  {
    pathMethod: ALL_ROUTES.INVOICES_LIST_COMMERCE.method,
    displayText: 'Invoices',
    icon: SVGS.InvoiceTabIcon,
    permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
  },
  {
    pathMethod: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method,
    displayText: 'Ledger',
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions,
    icon: SVGS.LedgerTabIcon,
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
    },
    {
      displayText: 'Reports',
      permissions: [],
      icon: SVGS.ReportsIcon,
    },
  ],
  reports: [],
  settings: [
    {
      displayText: 'Account',
      permissions: [],
      icon: SHARED_SVGS.sidebarMyAccountIcon,
    },
    {
      displayText: 'Team',
      permissions: [],
      icon: SHARED_SVGS.sidebarTeamIcon,
    },
    {
      displayText: 'GST Portal',
      permissions: [],
      icon: SHARED_SVGS.sidebarGstPortalIcon,
    },
    {
      displayText: 'Payments',
      permissions: [],
      icon: SHARED_SVGS.sidebarPaymentsIcon,
    },
    {
      displayText: 'Notification',
      permissions: [],
      icon: SHARED_SVGS.sidebarNotificationIcon,
    },
    {
      displayText: 'Apps & Concent',
      permissions: [],
      icon: SHARED_SVGS.sidebarAppsAndConcentIcon,
    },
    {
      displayText: 'Import History',
      permissions: [],
      icon: SHARED_SVGS.sidebarMyAccountIcon,
    },
  ],
};
