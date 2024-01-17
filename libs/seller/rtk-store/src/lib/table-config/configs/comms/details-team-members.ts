import { ColumnConfig, CommsDetailsTeamMembersColumnKey } from '@zonofi/shared';

export const commsDetailsTeamMembersConfig: Record<
  CommsDetailsTeamMembersColumnKey,
  ColumnConfig
> = {
  teamMemberName: {
    name: 'Team Members',
    field: 'avatarNameStatus',
  },
  city: { name: 'City' },
  state: { name: 'State' },
  added: { name: '' },
};
