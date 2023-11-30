
import { ColumnConfig, CFATeamInvitesColumnKey } from '@zonofi/shared';

export const cfaTeamInvitesConfig: Record<CFATeamInvitesColumnKey, ColumnConfig> = {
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
    isComponent: true
  },
  status: {
    name: 'Invite Status',
    isComponent: true
  },
  actions: { name: '', alignment: 'flex-end' },
};
