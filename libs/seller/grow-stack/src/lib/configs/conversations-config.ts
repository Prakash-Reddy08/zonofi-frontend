import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const conversationsConfig: Record<any, ColumnConfig> = {
  companyName: {
    name: 'Customer Name',
    enableGroup: true,
  },
  date: {
    name: 'Date & Time',
  },
  conversation: {
    name: 'Conversation',
  },
  status: {
    name: 'Status',
    enableGroup: true,
  },
  tags: {
    name: 'Tags',
  },
  assignedTo: {
    name: 'Assigned to',
    enableGroup: true,
  },
  // groups: {
  //   name: 'Groups',
  //   enableGroup: true,
  // },
};
