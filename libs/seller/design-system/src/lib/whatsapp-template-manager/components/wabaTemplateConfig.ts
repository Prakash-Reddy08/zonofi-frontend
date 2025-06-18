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
    name: 'Rejection Reason',
    alignment: 'center',
  },
  lastEdited: {
    name: 'Last Edited',
  },
  action: {
    name: 'Actions',
    isComponent: true,
    alignment: 'center',
  },
};

export const ConsumptionMetricsConfig: Record<any, ColumnConfig> = {
  date: {
    name: 'Date',
  },
  marketingCount: {
    name: 'Marketing',
    alignment: 'center',
  },
  utilityCount: {
    name: 'Utility',
    alignment: 'center',
  },

  serviceCount: {
    name: 'Service',
    alignment: 'center',
  },
  AuthCount: {
    name: 'Authentication',
    alignment: 'center',
  },
};
