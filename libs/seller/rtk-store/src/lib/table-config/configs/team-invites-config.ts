
import { ColumnConfig, TeamInvitesColumnKey } from '@zonofi/shared';

export const teamInvitesConfig: Record<TeamInvitesColumnKey, ColumnConfig> = {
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
    name: 'Status',
    isComponent: true
  }
};
