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
  lastEdited: {
    name: 'Last Edited',
  },

  action: {
    name: 'Actions',
    isComponent: true,
  },
};

export const wabaMasterTemplateConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  templateName: {
    name: 'Template Name',
  },
  Language: {
    name: 'Language',
  },
  lastEdited: {
    name: 'Last Edited',
  },
  action: {
    name: 'Actions',
    isComponent: true,
  },
};
