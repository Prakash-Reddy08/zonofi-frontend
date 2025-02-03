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
  serviceProvider: {
    name: 'Service Provider',
  },
  status: {
    name: 'Status',
    field: 'component',
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true
  },
};
