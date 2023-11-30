
import { ColumnConfig, CustomerTeamInvitesColumnKey } from '@zonofi/shared';

export const customerTeamInvitesConfig: Record<CustomerTeamInvitesColumnKey, ColumnConfig> = {
  user: {
    name: 'User',
    isComponent: true,
  },
  role: {
    name: 'Role',
    field: 'role',
  },
  status: {
    name: 'Invite Status',
    isComponent: true
  },
  actions: { name: '', alignment: 'flex-end' },
};
