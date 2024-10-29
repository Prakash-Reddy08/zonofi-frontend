import { SVGS } from '@zonofi/seller-components';
import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PERMISSIONS_LIST,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
} from '@zonofi/shared';
import { CustomerLeftSidebarKeys } from '../../primary-sidebar/side-bar-types';

export interface SidebarRightItem {
  pathMethod?: any;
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
    path: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
    permissions: PERMISSIONS_LIST.DIVISIONS_LIST.permissions,
    displayText: 'Campaign',
    icon: SHARED_SVGS.CampaignIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.ORDERS_LIST,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.permissions,
    displayText: 'Orders',
    icon: SVGS.OrdersTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.INVOICES_LIST,
    displayText: 'Invoices',
    icon: SVGS.InvoiceTabIcon,
    permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.PAYMENTS_LIST,
    displayText: 'Payments',
    icon: SVGS.PaymentsIcon,
    permissions: PERMISSIONS_LIST.INVOICES_LIST.permissions,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.LEDGERS_CUSTOMERS_LIST,
    displayText: 'Ledger',
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.permissions,
    icon: SVGS.LedgerTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.permissions,
    displayText: 'Products',
    icon: SVGS.ProductsTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.permissions,
    displayText: 'Schemes',
    icon: SVGS.SchemesIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    permissions: PERMISSIONS_LIST.CUSTOMERS_LIST.permissions,
    displayText: 'Customers',
    icon: SVGS.CustomersTabIcon,
  },

  {
    path: CFA_COMMERCE_APP_ROUTES.RETURNS_LIST,
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.permissions,
    displayText: 'Returns',
    icon: SHARED_SVGS.sidebarReturnsIcon,
  },

  {
    path: CFA_COMMERCE_APP_ROUTES.CFA_LIST,
    displayText: 'CFA',
    permissions: PERMISSIONS_LIST.CFA_LIST.permissions,
    icon: SVGS.Cfa,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST,
    permissions: PERMISSIONS_LIST.DIVISIONS_LIST.permissions,
    displayText: 'Divisions',
    icon: SVGS.DivisionsTabIcon,
  },
  {
    path: CFA_COMMERCE_APP_ROUTES.PRICE_LIST,
    permissions: PERMISSIONS_LIST.DIVISIONS_LIST.permissions,
    displayText: 'Price List',
    icon: SVGS.PriceListIcon,
  },
];

export const sidebarRightPrincipalMap: SidebarRightMap = {
  sales: mapValueForPrinipalsAndHome,
  home: mapValueForPrinipalsAndHome,
  principals: [],
  reports: [
    {
      displayText: 'Customer Analysis',
      permissions: [],
      icon: SVGS.CustomersTabIcon,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS,
    },
    {
      displayText: 'Product Analysis',
      permissions: [],
      icon: SVGS.ProductsTabIcon,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCT_PERFORMACE_REPORTS,
    },
    {
      displayText: 'Sales Team Activity',
      permissions: [],
      icon: SVGS.SalesTeamActivityTabIcon,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.SALES_LEADERBOARD_REPORTS,
    },
    {
      displayText: 'Checkins',
      permissions: [],
      icon: SVGS.CheckinTabIcon,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.SALES_TEAM_CHECKIN_REPORTS,
    },
    {
      displayText: 'Order Report',
      permissions: [],
      icon: SVGS.OrdersTabIcon,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_REPORTS,
    },
    {
      displayText: 'Invoice Report',
      permissions: [],
      icon: SVGS.InvoiceTabIcon,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.INVOICE_REPORTS,
    },
    {
      displayText: 'Payment Report',
      permissions: [],
      icon: SVGS.PaymentsNavIcon,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.PAYMENT_REPORTS,
    },
    {
      displayText: 'Supply Tracker',
      permissions: [],
      icon: SVGS.SupplyTrackerTabIcon,
      path: PRINCIPAL_COMMERCE_APP_ROUTES.CFA_REPORTS,
    },

    // {
    //   displayText: 'Customer',
    //   permissions: [],
    //   icon: SVGS.CustomersTabIcon,
    //   path: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_REPORTS,
    // },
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
      displayText: 'My Team',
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
      icon: SVGS.PaymentsIcon,
      path: ALL_ROUTES.PAYMENTS.path,
    },
    {
      displayText: 'Notification',
      permissions: [],
      icon: SHARED_SVGS.sidebarNotificationIcon,
      path: ALL_ROUTES.NOTIFICATIONS.path,
    },
    {
      displayText: 'WhatsApp',
      permissions: [],
      icon: SHARED_SVGS.whatsAppSideBarIcon,
      path: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
    },
    {
      displayText: 'Apps & Consent',
      permissions: [],
      icon: SHARED_SVGS.sidebarAppsAndConcentIcon,
      path: ALL_ROUTES.CONFIGURATIONS.path,
    },
    {
      displayText: 'Customer Hierarchy',
      permissions: [],
      icon: SVGS.Hierarchy,
      path: ALL_ROUTES.HIERARCHY_LIST.path,
    },
    {
      displayText: 'Import',
      permissions: [],
      icon: SHARED_SVGS.sidebarImportIcon,
      path: ALL_ROUTES.BULK_IMPORTS.path,
    },
    {
      displayText: 'Config Settings',
      permissions: [],
      icon: SHARED_SVGS.ConfigIconSVG,
      path: ALL_ROUTES.WORKSPACE_SETTINGS.path,
    },
    // {
    //   displayText: 'Import History',
    //   permissions: [],
    //   icon: SHARED_SVGS.sidebarImportIcon,
    //   path: ALL_ROUTES.IMPORTS.path,
    // },
  ],
};
