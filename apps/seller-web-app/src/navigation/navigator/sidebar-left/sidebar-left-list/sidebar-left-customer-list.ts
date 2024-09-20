import {
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  getZonoMoneyRoute,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
} from '@zonofi/shared';
import { CustomerLeftSidebarKeys } from '../../primary-sidebar/side-bar-types';
import { MutableRefObject } from 'react';
import { DtTourSidebarLeftRefs } from '../../base-layout/base-layout-new';

interface SidebarItem {
  displayText: string;
  icon: any; // Adjust the type of 'icon' accordingly based on SHARED_SVGS
  iconHighlightPaths?: any[]; // Adjust the type of 'iconHighlightPaths' accordingly
  key: CustomerLeftSidebarKeys;
  path?: any;
  dynamicPath?: any;
  dynamicIconHighlightPaths?: any[]; // Adjust the type of 'iconHighlightPaths' accordingly
  tourRef?: MutableRefObject<any>;
}

export const getSidebarLeftCustomerList = (
  tourRefs: DtTourSidebarLeftRefs,
  isPharmConect: boolean
) => {
  const sidebarLeftCustomerList: SidebarItem[] = [
    {
      displayText: '',
      icon: SHARED_SVGS.SidebarHomeIcon,
      iconHighlightPaths: isPharmConect ? [] : [ALL_ROUTES.HOME_PAGE.path],
      key: 'home',
      path: ALL_ROUTES.HOME_PAGE.path,
      tourRef: tourRefs?.dt_home,
    },
    {
      displayText: 'Principals',
      icon: SHARED_SVGS.SidebarPrincipalsIcon,
      dynamicIconHighlightPaths: [
        CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method,
        CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method,
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method,
        CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method,
        CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_LIST.method,
        CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method,
      ],
      iconHighlightPaths: isPharmConect
        ? [
            ALL_ROUTES.HOME_PAGE.path,
            ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path,
            ALL_ROUTES.THREAD_BASE_ROUTE.path,
          ]
        : [],
      dynamicPath: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method,
      key: 'principals',
      tourRef: tourRefs?.dt_principals,
    },
    {
      displayText: 'Sales',
      icon: SHARED_SVGS.SidebarSalesIcon,
      iconHighlightPaths: [
        CUSTOMER_COMMERCE_APP_ROUTES.PAYMENTS_LIST.method,
        getZonoMoneyRoute(
          ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
          ALL_ROUTES.DAYBOOK_DETAILS.path
        ),
      ],
      key: 'sales',
      path: getZonoMoneyRoute(
        ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
        ALL_ROUTES.DAYBOOK_DETAILS.path
      ),
      tourRef: tourRefs?.dt_sales,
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
        PRINCIPAL_COMMERCE_APP_ROUTES.INVOICE_REPORTS,
      ],
      key: 'reports',
      path: PRINCIPAL_COMMERCE_APP_ROUTES.CFA_REPORTS,
      tourRef: tourRefs?.dt_reports,
    },
    {
      displayText: 'Settings',
      icon: SHARED_SVGS.SidebarSettingsIcon,
      iconHighlightPaths: [
        ALL_ROUTES.FIRM_DETAILS.path,
        ALL_ROUTES.TEAM_INVITES_LIST.path,
        ALL_ROUTES.CREDENTIALS.path,
        ALL_ROUTES.PAYMENTS.path,
        ALL_ROUTES.CONFIGURATIONS.path,
        ALL_ROUTES.IMPORTS.path,
        ALL_ROUTES.BULK_IMPORTS.path,
        ALL_ROUTES.BULK_IMPORT_DETAILS.path,
        ALL_ROUTES.NOTIFICATIONS.path,
        ALL_ROUTES.WORKSPACE_SETTINGS.path,
      ],
      key: 'settings',
      path: ALL_ROUTES.FIRM_DETAILS.path,
      tourRef: tourRefs?.dt_profile_settings,
    },
  ];

  return sidebarLeftCustomerList;
};
