import { SVGS } from '@zonofi/seller-components';
import { SHARED_SVGS, SUPER_ADMIN_ROUTES, USERS_LIST } from '@zonofi/shared';

export const superAdminSideBarList = [
  // {
  //   name: 'Home',
  //   icon: SHARED_SVGS.SidebarHomeIcon,
  //   disabled: true,
  // },
  // {
  //   name: 'Ops Metrics',
  //   icon: SHARED_SVGS.opsMetricsSideBarIcon,
  //   disabled: true,
  // },
  // {
  //   name: 'Customers',
  //   icon: SHARED_SVGS.CustomersSideBarIcon,
  // },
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
  {
    path: USERS_LIST?.PRINCIPAL_USERS,
    name: 'Principal Users',
    icon: SHARED_SVGS.supportUsersSideBarIcon,
    disabled: true,
  },
  {
    path: USERS_LIST?.WABA_USERS,
    name: 'Waba Users',
    icon: SHARED_SVGS.WabaUserIcon,
    disabled: true,
  },
  {
    path: USERS_LIST?.MAPPING_REPORT,
    name: 'Mapping Report',
    icon: SHARED_SVGS.supportUsersSideBarIcon,
    disabled: true,
  },
];
