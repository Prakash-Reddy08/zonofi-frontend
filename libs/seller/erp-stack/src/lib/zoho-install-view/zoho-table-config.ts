import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const zohoApisTableConfig: Record<any, ColumnConfig> = {
  apiKey: {
    name: 'API Key',
  },
  apiSecrect: {
    name: 'API Secrect',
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
