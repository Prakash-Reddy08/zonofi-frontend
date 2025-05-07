import { SidebarIcons } from '@zonofi/shared';

type SidebarPath = string | ((val: string) => string);

export interface PrimarySidebarItem {
  displayText: string;
  icon: keyof typeof SidebarIcons;
  key: SellerPrimarySidebarKeys;
  path: SidebarPath;
  activePaths?: SidebarPath[];
}

export type SellerPrimarySidebarKeys =
  | 'home'
  | 'sales'
  | 'reports'
  | 'settings'
  | 'principals';

export interface SecondarySidebarItem {
  key: SellerSecondarySidebarKeys;
  displayText: string;
  icon: keyof typeof SidebarIcons;
  path: SidebarPath;
  permissions: string[];
  section?: SecondarySidebarSections;
}

type SalesItemsKeys =
  | 'threads'
  | 'campaigns'
  | 'customers'
  | 'products'
  | 'orders'
  | 'invoices'
  | 'payments'
  | 'ledgers'
  | 'channels'
  | 'schemes'
  | 'pricelist'
  | 'returns';

type ReportKey =
  | 'customerAnalysis'
  | 'productAnalysis'
  | 'salesTeamActivity'
  | 'checkins'
  | 'orderReport'
  | 'orderItemsReport'
  | 'invoiceReport'
  | 'paymentReport'
  | 'supplyTracker';

type SettingsMenuKey =
  | 'account'
  | 'myTeam'
  | 'whatsApp'
  | 'bots'
  | 'import'
  | 'cfa'
  | 'divisions'
  | 'appsAndConsent'
  | 'notification'
  | 'bankDetails'
  | 'gstPortal'
  | 'configSettings';

export type SellerSecondarySidebarKeys =
  | SalesItemsKeys
  | ReportKey
  | SettingsMenuKey;

export type SecondarySidebarSections = 'section1' | 'section2' | 'section3';
