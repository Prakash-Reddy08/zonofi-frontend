import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  getZonoMoneyRoute,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
} from '@zonofi/shared';
import { CustomerLeftSidebarKeys } from '../../primary-sidebar/side-bar-types';
import { MutableRefObject } from 'react';

interface SidebarItem {
  displayText: string;
  icon: any; // Adjust the type of 'icon' accordingly based on SHARED_SVGS
  iconHighlightPaths?: any[]; // Adjust the type of 'iconHighlightPaths' accordingly
  key: CustomerLeftSidebarKeys;
  path?: any;
  dynamicPath?: any;
  dynamicIconHighlightPaths?: any[]; // Adjust the type of 'iconHighlightPaths' accordingly
  ref?: MutableRefObject<any>;
}

export const getSidebarLeftPrincipalList = (isPharmConnect: boolean) => {
  const sidebarLeftPrincipalList: SidebarItem[] = [
    {
      displayText: '',
      icon: SHARED_SVGS.SidebarHomeIcon,
      iconHighlightPaths: [ALL_ROUTES.HOME_PAGE.path],
      key: 'home',
      path: ALL_ROUTES.HOME_PAGE.path,
    },
    {
      displayText: 'Sales',
      icon: SHARED_SVGS.SidebarSalesIcon,
      iconHighlightPaths: [
        ...Object.values(CFA_COMMERCE_APP_ROUTES),
        ...ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
        ...ALL_ROUTES.THREAD_BASE_ROUTE.path,
        ...(isPharmConnect ? ALL_ROUTES.HOME_PAGE.path : {}),
      ],
      key: 'sales',
      path: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    },
    {
      displayText: 'Reports',
      icon: SHARED_SVGS.SidebarReportsIcon,
      iconHighlightPaths: [
        PRINCIPAL_COMMERCE_APP_ROUTES.REPORTS_LIST,
        PRINCIPAL_COMMERCE_APP_ROUTES.CFA_REPORTS,
        PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_REPORTS,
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
    {
      displayText: 'Settings',
      icon: SHARED_SVGS.SidebarSettingsIcon,
      iconHighlightPaths: [
        ALL_ROUTES.FIRM_DETAILS.path,
        ALL_ROUTES.TEAM_INVITES_LIST.path,
        ALL_ROUTES.SALES_TEAM_SCREEN.path,
        ALL_ROUTES.CREDENTIALS.path,
        ALL_ROUTES.PAYMENTS.path,
        ALL_ROUTES.CONFIGURATIONS.path,
        ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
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
      ],
      key: 'settings',
      path: ALL_ROUTES.FIRM_DETAILS.path,
    },
  ];

  return sidebarLeftPrincipalList;
};
