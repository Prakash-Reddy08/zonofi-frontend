export interface PrimarySidebarItem {
  displayText: string;
  icon: string;
  key: PrimarySidebarKeys;
  path: string | ((val: string) => string);
  activePaths?: Array<string | ((val: string) => string)>;
}

export type PrimarySidebarKeys =
  | 'home'
  | 'sales'
  | 'reports'
  | 'settings'
  | 'principals';
