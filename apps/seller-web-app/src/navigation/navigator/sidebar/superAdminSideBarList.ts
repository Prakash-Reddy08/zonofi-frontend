import { SVGS } from '@zonofi/seller-components';
import { SHARED_SVGS, SUPER_ADMIN_ROUTES, USERS_LIST } from '@zonofi/shared';

export const superAdminSideBarList = [
  {
    path: 'sdsd',
    name: 'Home',
    icon: SHARED_SVGS.SidebarHomeIcon,
    disabled: true,
  },
  {
    path: 'sdsd',
    name: 'Ops Metrics',
    icon: SHARED_SVGS.opsMetricsSideBarIcon,
    disabled: true,
  },
  {
    path: 'sdsd',
    name: 'Customers',
    icon: SHARED_SVGS.CustomersSideBarIcon,
  },
  {
    path: SUPER_ADMIN_ROUTES.ROLES_LIST,
    name: 'Roles and Access',
    icon: SHARED_SVGS.rolesAndAccessSideBarIcon,
    disabled: true,
  },

  {
    path: USERS_LIST?.USERS,
    name: 'Support Users',
    icon: SHARED_SVGS.supportUsersSideBarIcon,
    disabled: true,
  },
];
