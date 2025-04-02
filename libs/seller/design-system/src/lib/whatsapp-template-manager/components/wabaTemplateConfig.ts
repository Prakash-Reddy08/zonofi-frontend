import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const wabaTemplateConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
    alignment: 'center',
  },
  templateName: {
    name: 'Template Name',
    alignment: 'center',
  },
  Language: {
    name: 'Language',
    alignment: 'center',
  },
  status: {
    name: 'Status',
    alignment: 'center',
  },
  statusInfo: {
    name: 'Rejection Reason',
    alignment: 'center',
  },
  lastEdited: {
    name: 'Last Edited',
    alignment: 'center',
  },
  action: {
    name: 'Actions',
    isComponent: true,
    alignment: 'center',
  },
};
