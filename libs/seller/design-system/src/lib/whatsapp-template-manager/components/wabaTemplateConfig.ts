import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const wabaTemplateConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  templateName: {
    name: 'Template Name',
  },
  Language: {
    name: 'Language',
  },
  status: {
    name: 'Status',
  },

  statusInfo: {
    name: 'Description',
  },

  lastEdited: {
    name: 'Last Edited',
  },

  action: {
    name: 'Actions',
    isComponent: true,
  },
};
