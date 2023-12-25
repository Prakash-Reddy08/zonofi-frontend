import { ColumnConfig, CommsTeamMembersColumnKey } from '@zonofi/shared';

export const commsTeamMembersConfig: Record<
  CommsTeamMembersColumnKey,
  ColumnConfig
> = {
  teamMemberName: { name: 'Team Members' },
  type: { name: 'Type' },
  customerCode: { name: 'Customer ID' },
  city: { name: 'City' },
  state: { name: 'State' },
  added: { name: '' },
};
