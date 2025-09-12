import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const wabaConfig: Record<any, ColumnConfig> = {
  wabaId: {
    name: 'WABA ID',
  },
  displayName: {
    name: 'Display Name',
  },
  whatsAppNumber: {
    name: 'WhatsApp Number',
  },
  messageLimit: {
    name: 'Message Limit',
  },
  qualityRating: {
    name: 'Quality Rating',
  },

  serviceProvider: {
    name: 'Service Provider',
  },
  status: {
    name: 'Status',
    field: 'component',
  },
  wabaType: {
    name: 'WABA Type',
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};

export const wabaCloudAccountCatalogConfig: Record<any, ColumnConfig> = {
  catalogueName: { name: 'Catalogue Name' },
  catalogueId: { name: 'Catalogue ID' },
  productsSync: { name: 'Products Synced' },
  lastSyncedDate: { name: 'Last Synced Date' },
  catalogueStatus: { name: 'Catalogue Status' },
};
