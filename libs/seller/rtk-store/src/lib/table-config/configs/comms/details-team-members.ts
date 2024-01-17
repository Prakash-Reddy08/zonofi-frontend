import { ColumnConfig, CommsDetailsTeamMembersColumnKey } from '@zonofi/shared';

export const commsDetailsTeamMembersConfig: Record<
  CommsDetailsTeamMembersColumnKey,
  ColumnConfig
> = {
  teamMemberName: {
    name: 'Team Members',
    isCheckboxField: true,
    isComponent: true,
  },
  city: { name: 'City' },
  state: { name: 'State' },
  added: { name: '' },
};
