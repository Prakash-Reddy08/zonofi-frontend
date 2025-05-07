import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import { PrimarySidebarItem, PrimarySidebarKeys } from './types';

const PrimarySidebar: Record<PrimarySidebarKeys, PrimarySidebarItem> = {
  home: {
    displayText: 'Home',
    icon: 'HomeIcon',
    activePaths: [ALL_ROUTES.HOME_PAGE.path],
    key: 'home',
    path: ALL_ROUTES.HOME_PAGE.path,
  },
  sales: {
    displayText: 'Sales',
    icon: 'SalesIcon',
    activePaths: [
      ...Object.values(CFA_COMMERCE_APP_ROUTES),
      ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
      ALL_ROUTES.THREAD_BASE_ROUTE.path,
      ALL_ROUTES.ORDER_UPLOAD.path,
      ALL_ROUTES.PRODUCTS_UPLOAD.path,
      PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_UPLOAD_HISTORY,
      PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_HISTORY,
      ALL_ROUTES.CUSTOMERS_UPLOAD.path,
      ALL_ROUTES.ERP_ORDER_UPLOAD_BATCH_DETAILS.path,
      ALL_ROUTES.ERP_PRODUCT_UPLOAD_BATCH_DETAILS.path,
      ALL_ROUTES.ERP_CUSTOMERS_UPLOAD_BATCH_DETAILS.path,
    ],
    key: 'sales',
    path: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
  },
  principals: {
    displayText: 'Principals',
    icon: 'PrincipalsIcon',
    activePaths: [
      CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method,
      ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
      ALL_ROUTES.THREAD_BASE_ROUTE.path,
    ],
    path: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method,
    key: 'principals',
  },
  reports: {
    displayText: 'Reports',
    icon: 'ReportsIcon',
    activePaths: [
      PRINCIPAL_COMMERCE_APP_ROUTES.REPORTS_LIST,
      PRINCIPAL_COMMERCE_APP_ROUTES.CFA_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_LINE_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.SALES_LEADERBOARD_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCT_PERFORMACE_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.INVOICE_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.PAYMENT_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.SALES_TEAM_CHECKIN_REPORTS,
      ALL_ROUTES.SALES_TEAM_ACTIVITY_MEMBER_DETAILS.path,
    ],
    key: 'reports',
    path: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS,
  },
  settings: {
    displayText: 'Settings',
    icon: 'SettingsIcon',
    activePaths: [
      ALL_ROUTES.FIRM_DETAILS.path,
      ALL_ROUTES.TEAM_INVITES_LIST.path,
      ALL_ROUTES.SALES_TEAM_SCREEN.path,
      ALL_ROUTES.CREDENTIALS.path,
      ALL_ROUTES.PAYMENTS.path,
      ALL_ROUTES.CONFIGURATIONS.path,
      ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
      ALL_ROUTES.MESSAGE_BOTS.path,
      ALL_ROUTES.MESSAGE_BOTS_SETTING.path,
      ALL_ROUTES.WHATSAPP_TEMPLATE_MANAGER.path,
      ALL_ROUTES.WHATSAPP_TEMPLATE_DETAILS.path,
      ALL_ROUTES.IMPORTS.path,
      ALL_ROUTES.BULK_IMPORTS.path,
      ALL_ROUTES.BULK_IMPORT_DETAILS.path,
      ALL_ROUTES.NOTIFICATIONS.path,
      ALL_ROUTES.HIERARCHY_LIST.path,
      ALL_ROUTES.HIERARCHY_CREATE.path,
      ALL_ROUTES.HIERARCHY_GROUP.path,
      ALL_ROUTES.HIERARCHY_GROUP_CREATE.path,
      ALL_ROUTES.HIERARCHY_SEGMENTATION.path,
      ALL_ROUTES.CUSTOMER_SETTINGS.path,
      ALL_ROUTES.WORKSPACE_SETTINGS.path,
      ALL_ROUTES.DIVISION_CONFIGURATION_SETTINGS.path,
      ALL_ROUTES.CUSTOMER_GROUP_SETTINGS.path,
      ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path,
      ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path,
      ALL_ROUTES.BANK_DETAILS.path,
      ALL_ROUTES.CFA_LIST.path,
      ALL_ROUTES.DIVISIONS_LIST.path,
      ALL_ROUTES.CFA_BULK_FILE_UPLOAD.path,
      ALL_ROUTES.DIVISIONS_BULK_FILE_UPLOAD.path,
    ],
    key: 'settings',
    path: ALL_ROUTES.FIRM_DETAILS.path,
  },
};

const getRequiredSidebarItems = (
  keys: PrimarySidebarKeys[]
): PrimarySidebarItem[] => {
  return keys.map((key) => PrimarySidebar[key]);
};

export const SellerPrimarySidebar = getRequiredSidebarItems([
  'home',
  'sales',
  'reports',
  'settings',
]);

export const SalesTeamSidebar = getRequiredSidebarItems([
  'home',
  'sales',
  'settings',
]);

export const BuyerSidebar = getRequiredSidebarItems([
  'home',
  'principals',
  'settings',
]);
