import { ColumnConfig, CommsTeamMembersColumnKey } from '@zonofi/shared';

export const commsTeamMembersConfig: Record<
  CommsTeamMembersColumnKey,
  ColumnConfig
> = {
  teamMemberName: { name: 'Team Members', field: 'avatarNameStatus' },
  type: { name: 'Type' },
  city: { name: 'City' },
  state: { name: 'State' },
  added: { name: '' },
};
