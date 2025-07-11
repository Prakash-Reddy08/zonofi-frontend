import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const whatsappGroupMembers: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
    isCheckboxField: true,
    field: 'checkboxText',
  },
  members: {
    name: 'Members',
    field: 'component',
  },
  mobileNumber: {
    name: 'Mobile Number',
  },
  groupStatus: {
    name: 'Group Status',
    isComponent: true,
  },
};
