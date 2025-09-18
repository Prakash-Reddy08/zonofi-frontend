import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const conversationsConfig: Record<any, ColumnConfig> = {
  companyName: {
    name: 'Customer Name',
    isComponent: true,
  },
  date: {
    name: 'Date & Time',
  },
  conversation: {
    name: 'Conversation',
    isComponent: true,
  },
  status: {
    name: 'Status',
    isComponent: true,
  },
  tags: {
    name: 'Tags',
    isComponent: true,
  },
  assignedTo: {
    name: 'Assigned to',
    isComponent: true,
  },
  groups: {
    name: 'Groups',
    isComponent: true,
  },
};
