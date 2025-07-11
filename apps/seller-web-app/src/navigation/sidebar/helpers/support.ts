import { ALL_ROUTES } from '@zonofi/shared';
import { PrimarySidebarItem, SupportSidebarKeys } from './types';

export const SupportSidebarItems: PrimarySidebarItem[] = [
  {
    displayText: 'Home',
    icon: 'Home',
    key: SupportSidebarKeys.Home,
    path: '',
  },
  {
    displayText: 'Customers',
    icon: 'Customers',
    key: SupportSidebarKeys.Customers,
    path: ALL_ROUTES.SUPPORT_CUSTOMERS_LIST.path,
  },
  {
    displayText: 'Reports',
    icon: 'Reports',
    key: SupportSidebarKeys.Reports,
    path: '',
  },
];
