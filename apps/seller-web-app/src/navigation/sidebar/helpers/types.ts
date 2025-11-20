import { SidebarIcons } from '@zonofi/shared';
import { FIN_EVENTS } from '@zonofi/seller-rtk-store';

type SidebarPath = string | ((val: string) => string);

export interface PrimarySidebarItem {
  displayText: string;
  icon: keyof typeof SidebarIcons;
  key: SellerPrimarySidebarKeys | SupportSidebarKeys | SuperAdminSidebarKeys;
  path: SidebarPath;
  activePaths?: SidebarPath[];
}

export enum SellerPrimarySidebarKeys {
  Home = 'home',
  Sales = 'sales',
  Reports = 'reports',
  Settings = 'settings',
  Principals = 'principals',
}

export interface SecondarySidebarItem {
  key: SellerSecondarySidebarKeys;
  displayText: string;
  icon: keyof typeof SidebarIcons;
  path: SidebarPath;
  permissions: string[];
  section?: SecondarySidebarSections;
  trackFinEvent?: FIN_EVENTS;
  activePaths: string[];
  isHidden?: boolean;
}

type SalesItemsKeys =
  | 'threads'
  | 'campaigns'
  | 'ai-agent'
  | 'customers'
  | 'products'
  | 'orders'
  | 'invoices'
  | 'payments'
  | 'ledgers'
  | 'fieldOps'
  | 'channels'
  | 'schemes'
  | 'pricelist'
  | 'returns'
  | 'surveys'
  | 'grow';

type ReportKey =
  | 'customerAnalysis'
  | 'productAnalysis'
  | 'salesTeamActivity'
  | 'checkins'
  | 'orderReport'
  | 'orderItemsReport'
  | 'invoiceReport'
  | 'paymentReport'
  | 'supplyTracker'
  | 'dynamicSegments'
  | 'salesTeamClockInReport';

type SettingsMenuKey =
  | 'account'
  | 'myTeam'
  | 'whatsApp'
  | 'botSetting'
  | 'import'
  | 'cfa'
  | 'divisions'
  | 'appsAndConsent'
  | 'notification'
  | 'bankDetails'
  | 'fileManager'
  | 'contentHub'
  | 'gstPortal'
  | 'configSettings';

export type SellerSecondarySidebarKeys =
  | SalesItemsKeys
  | ReportKey
  | SettingsMenuKey;

export type SecondarySidebarSections = 'section1' | 'section2' | 'section3';

export enum SupportSidebarKeys {
  Home = 'home',
  Customers = 'customers',
  Reports = 'reports',
}

export enum SuperAdminSidebarKeys {
  RolesAccess = 'roles_access',
  Support = 'support',
  Principals = 'principals',
  Waba = 'waba',
  MappingReports = 'mapping_reports',
}
