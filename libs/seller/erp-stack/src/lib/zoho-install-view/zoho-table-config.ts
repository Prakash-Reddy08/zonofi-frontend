import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const zohoApisTableConfig: Record<any, ColumnConfig> = {
  apiKey: {
    name: 'API Key',
    isComponent: true,
  },
  apiSecrect: {
    name: 'API Secrect',
    isComponent: true,
  },
  status: {
    name: 'Status',
    isComponent: true,
  },
  createdBy: {
    name: 'Created By',
    isComponent: true,
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};
