import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import { PrimarySidebarItem, SellerPrimarySidebarKeys } from './types';

const PrimarySidebar: Record<SellerPrimarySidebarKeys, PrimarySidebarItem> = {
  [SellerPrimarySidebarKeys.Home]: {
    displayText: 'Home',
    icon: 'Home',
    activePaths: [ALL_ROUTES.HOME_PAGE.path],
    key: SellerPrimarySidebarKeys.Home,
    path: ALL_ROUTES.HOME_PAGE.path,
  },
  [SellerPrimarySidebarKeys.Sales]: {
    displayText: 'Sales',
    icon: 'Sales',
    activePaths: [
      ...Object.values(CFA_COMMERCE_APP_ROUTES),
      ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
      ALL_ROUTES.THREAD_BASE_ROUTE.path,
      ALL_ROUTES.ORDER_UPLOAD.path,
      ALL_ROUTES.PRODUCTS_UPLOAD.path,
      PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCTS_UPLOAD_HISTORY,
      PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_HISTORY,
      PRINCIPAL_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_ROUTE,
      PRINCIPAL_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_CUSTOMER,
      PRINCIPAL_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN_EDIT,
      ALL_ROUTES.CUSTOMERS_UPLOAD.path,
      ALL_ROUTES.ERP_ORDER_UPLOAD_BATCH_DETAILS.path,
      ALL_ROUTES.ERP_PRODUCT_UPLOAD_BATCH_DETAILS.path,
      ALL_ROUTES.ERP_CUSTOMERS_UPLOAD_BATCH_DETAILS.path,
      ALL_ROUTES.SURVEYS_SCREEN.path,
      ALL_ROUTES.SURVEYS_DETAILS_SCREEN.path,
      ALL_ROUTES.SURVEYS_CREATOR_SCREEN.path,
      ALL_ROUTES.AI_AGENT_WORKFLOWS.path,
      ALL_ROUTES.AI_AGENT_WORKFLOWS_RESPONSES.path,
      ALL_ROUTES.AI_AGENT_TASKS.path,
      ALL_ROUTES.AI_AGENT_KNOWLEDGE.path,
      ALL_ROUTES.AI_AGENT_GUIDANCE.path,
      ALL_ROUTES.AI_AGENT_AUDIENCE.path,
      ALL_ROUTES.AI_AGENT_SETTINGS.path,
      ALL_ROUTES.BOTLIBRARY.path,
      ALL_ROUTES.MESSAGE_BOTS_SETTING.path,
      ALL_ROUTES.GROW_DASHBOARD.path,
      ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.path,
      ALL_ROUTES.THREAD_GROUPS_ROUTE.path,
    ],
    key: SellerPrimarySidebarKeys.Sales,
    path: ALL_ROUTES.THREAD_BASE_ROUTE.path,
  },
  [SellerPrimarySidebarKeys.Principals]: {
    displayText: 'Principals',
    icon: 'Principals',
    activePaths: [
      CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.SEGMENT_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_LIST.method,
      CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method,
      ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
      ALL_ROUTES.THREAD_BASE_ROUTE.path,
    ],
    path: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method,
    key: SellerPrimarySidebarKeys.Principals,
  },
  [SellerPrimarySidebarKeys.Reports]: {
    displayText: 'Reports',
    icon: 'Reports',
    activePaths: [
      PRINCIPAL_COMMERCE_APP_ROUTES.REPORTS_LIST,
      PRINCIPAL_COMMERCE_APP_ROUTES.CFA_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_LINE_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.SALES_LEADERBOARD_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.SALES_LEADERBOARD_CLOCKIN_REPORT,
      PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCT_PERFORMACE_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.INVOICE_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.PAYMENT_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.SALES_TEAM_CHECKIN_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.DYNAMIC_SEGMENTS_REPORTS,
      PRINCIPAL_COMMERCE_APP_ROUTES.DYNAMIC_SEGMENTS_REPORTS_DETAILS,
      ALL_ROUTES.SALES_TEAM_ACTIVITY_MEMBER_DETAILS.path,
    ],
    key: SellerPrimarySidebarKeys.Reports,
    path: PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS,
  },
  [SellerPrimarySidebarKeys.Settings]: {
    displayText: 'Settings',
    icon: 'Settings',
    activePaths: [
      ALL_ROUTES.FIRM_DETAILS.path,
      ALL_ROUTES.TEAM_INVITES_LIST.path,
      ALL_ROUTES.SALES_TEAM_SCREEN.path,
      ALL_ROUTES.CREDENTIALS.path,
      ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
      ALL_ROUTES.WHATSAPP_BOT_SETTING.path,
      ALL_ROUTES.WHATSAPP_TEMPLATE_MANAGER.path,
      ALL_ROUTES.WHATSAPP_TEMPLATE_DETAILS.path,
      ALL_ROUTES.IMPORTS.path,
      ALL_ROUTES.BULK_IMPORTS.path,
      ALL_ROUTES.BULK_IMPORT_DETAILS.path,
      ALL_ROUTES.NOTIFICATIONS.path,
      ALL_ROUTES.CUSTOMER_SETTINGS.path,
      ALL_ROUTES.WORKSPACE_SETTINGS.path,
      ALL_ROUTES.DIVISION_CONFIGURATION_SETTINGS.path,
      ALL_ROUTES.CUSTOMER_GROUP_SETTINGS.path,
      ALL_ROUTES.ERP_UPLOAD_BATCH_DETAILS.path,
      ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path,
      ALL_ROUTES.BANK_DETAILS.path,
      ALL_ROUTES.FILE_MANAGER.path,
      ALL_ROUTES.CFA_LIST.path,
      ALL_ROUTES.DIVISIONS_LIST.path,
      ALL_ROUTES.CFA_BULK_FILE_UPLOAD.path,
      ALL_ROUTES.DIVISIONS_BULK_FILE_UPLOAD.path,
      ALL_ROUTES.PRIVACYPOLICY_DETAILS.path,
      ALL_ROUTES.TERMSANDCONDITIONS_DETAILS.path,
      ALL_ROUTES.CANCELLATION_REFUND_DETAILS.path,
      ALL_ROUTES.CONTACTUS_DETAILS.path,
    ],
    key: SellerPrimarySidebarKeys.Settings,
    path: ALL_ROUTES.FIRM_DETAILS.path,
  },
};

const getRequiredSidebarItems = (
  keys: SellerPrimarySidebarKeys[]
): PrimarySidebarItem[] => {
  return keys.map((key) => PrimarySidebar[key]);
};

export const SellerPrimarySidebar = getRequiredSidebarItems([
  SellerPrimarySidebarKeys.Home,
  SellerPrimarySidebarKeys.Sales,
  SellerPrimarySidebarKeys.Reports,
  SellerPrimarySidebarKeys.Settings,
]);

export const SalesTeamSidebar = getRequiredSidebarItems([
  SellerPrimarySidebarKeys.Home,
  SellerPrimarySidebarKeys.Sales,
  SellerPrimarySidebarKeys.Settings,
]);

export const BuyerSidebar = getRequiredSidebarItems([
  SellerPrimarySidebarKeys.Home,
  SellerPrimarySidebarKeys.Principals,
  SellerPrimarySidebarKeys.Settings,
]);
