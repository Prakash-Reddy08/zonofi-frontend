import { ColumnConfig, CommsTeamMembersColumnKey } from '@zonofi/shared';

export const commsTeamMembersConfig: Record<
  CommsTeamMembersColumnKey,
  ColumnConfig
> = {
  teamMemberName: {
    name: 'Team Members',
    isCheckboxField: true,
    isComponent: true,
  },
  type: { name: 'Type' },
  city: { name: 'City' },
  state: { name: 'State' },
  added: { name: '' },
};
