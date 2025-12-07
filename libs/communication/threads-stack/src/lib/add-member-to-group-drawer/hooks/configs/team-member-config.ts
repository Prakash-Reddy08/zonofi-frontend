import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const teamMembersConfig: Record<any, ColumnConfig> = {
  teamMember: {
    name: 'Team Member',
    isComponent: true,
    isCheckboxField: false,
    field: 'checkboxText',
  },
  role: {
    name: 'Role',
    isComponent: true,
  },
  type: {
    name: 'Type',
  },
  action: {
    name: '',
    alignment: 'flex-end',
    isComponent: true,
  },
};
