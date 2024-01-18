import { ColumnConfig, CommsDetailsTeamMembersColumnKey } from '@zonofi/shared';

export const commsDetailsTeamMembersConfig: Record<
  CommsDetailsTeamMembersColumnKey,
  ColumnConfig
> = {
  teamMemberName: {
    name: 'Team Members',
    field: 'avatarNameStatus',
  },
  type: { name: 'Type' },
  city: { name: 'City' },
  state: { name: 'State' },
  // mobile: { name: 'Mobile' },
  // status: { name: 'Status' },
  action: { name: '' },
};
