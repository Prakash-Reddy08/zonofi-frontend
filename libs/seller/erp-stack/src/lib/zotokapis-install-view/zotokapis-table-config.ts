import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const zotokApisTableConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  name: {
    name: 'Name',
  },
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
  createdDate: {
    name: 'Created Date',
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
