import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncOrderInboundConfig: Record<any, ColumnConfig> = {
  updateData: {
    name: '',
    field: 'component',
  },
  customerName: {
    name: 'Customer Name',
  },
  refOrderNumber: {
    name: 'Ref Order Number',
  },
  sku: {
    name: 'SKU',
  },
  title: {
    name: 'Product Title',
  },
  qty: {
    name: 'Quantity',
  },
  price: {
    name: 'Price',
  },
  discount: {
    name: 'Discount',
  },
  mappingStatus: {
    name: 'Mapping Status',
    isComponent: true,
  },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
