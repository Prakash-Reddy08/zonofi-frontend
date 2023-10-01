import { SHARED_SVGS } from '@zonofi/shared';
import { CustomerLeftSidebarKeys } from '../../primary-sidebar/side-bar-types';

interface SidebarItem {
  displayText: string;
  icon: any; // Adjust the type of 'icon' accordingly based on SHARED_SVGS
  iconHighlightPaths: any[]; // Adjust the type of 'iconHighlightPaths' accordingly
  key: CustomerLeftSidebarKeys;
}

export const sidebarLeftCustomerList: SidebarItem[] = [
  {
    displayText: '',
    icon: SHARED_SVGS.SidebarHomeIcon,
    iconHighlightPaths: [],
    key: 'home',
  },
  {
    displayText: 'Principals',
    icon: SHARED_SVGS.SidebarPrincipalsIcon,
    iconHighlightPaths: [],
    key: 'principals',
  },
  {
    displayText: 'Sales',
    icon: SHARED_SVGS.SidebarSalesIcon,
    iconHighlightPaths: [],
    key: 'sales',
  },
  {
    displayText: 'Reports',
    icon: SHARED_SVGS.SidebarReportsIcon,
    iconHighlightPaths: [],
    key: 'reports',
  },
  {
    displayText: 'Settings',
    icon: SHARED_SVGS.SidebarSettingsIcon,
    iconHighlightPaths: [],
    key: 'settings',
  },
];
