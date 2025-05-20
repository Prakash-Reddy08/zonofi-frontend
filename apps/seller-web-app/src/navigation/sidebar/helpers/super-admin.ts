import { SUPER_ADMIN_ROUTES, USERS_LIST } from '@zonofi/shared';
import { PrimarySidebarItem, SuperAdminSidebarKeys } from './types';

export const SuperAdminSidebarItems: PrimarySidebarItem[] = [
  {
    displayText: 'Roles and Access',
    icon: 'RolesAccess',
    key: SuperAdminSidebarKeys.RolesAccess,
    path: SUPER_ADMIN_ROUTES.ROLES_LIST,
  },
  {
    displayText: 'Support Users',
    icon: 'SupportUser',
    key: SuperAdminSidebarKeys.Support,
    path: USERS_LIST.USERS,
  },
  {
    displayText: 'Principal Users',
    icon: 'SupportUser',
    key: SuperAdminSidebarKeys.Principals,
    path: USERS_LIST.PRINCIPAL_USERS,
  },
  {
    displayText: 'Waba Users',
    icon: 'WabaUser',
    key: SuperAdminSidebarKeys.Waba,
    path: USERS_LIST.WABA_USERS,
  },
  {
    displayText: 'Mapping Report',
    icon: 'SupportUser',
    key: SuperAdminSidebarKeys.MappingReports,
    path: USERS_LIST.MAPPING_REPORT,
  },
];
