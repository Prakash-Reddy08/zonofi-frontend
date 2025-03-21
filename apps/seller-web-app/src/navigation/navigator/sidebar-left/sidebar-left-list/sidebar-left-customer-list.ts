import {
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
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
  tourRef?: MutableRefObject<any>;
}

export const SidebarLeftCustomerList: SidebarItem[] = [
  {
    displayText: '',
    icon: SHARED_SVGS.SidebarHomeIcon,
    iconHighlightPaths: [ALL_ROUTES.HOME_PAGE.path],
    key: 'home',
    path: ALL_ROUTES.HOME_PAGE.path,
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
    iconHighlightPaths: [],
    dynamicPath: CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method,
    key: 'principals',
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
  },
];
