import { ColumnConfig, PrincipalTeamInvitesColumnKey } from '@zonofi/shared';

export const principalTeamInvitesConfig: Record<
  PrincipalTeamInvitesColumnKey,
  ColumnConfig
> = {
  user: {
    name: 'User',
    isComponent: true,
  },
  role: {
    name: 'Role',
    field: 'role',
  },
  divisionsCFALocation: {
    name: 'Divisions / CFA Location',
    isComponent: true,
  },
  status: {
    name: 'Invite Status',
    isComponent: true,
  },
  customer: {
    name: 'Customers',
    field: 'addAction',
  },
  actions: { name: '', alignment: 'flex-end' },
};
