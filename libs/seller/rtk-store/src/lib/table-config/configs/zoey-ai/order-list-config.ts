import { ColumnConfig, ZoeyOrderListColumnKey } from '@zonofi/shared';

export const zoeyOrderListConfig: Record<ZoeyOrderListColumnKey, ColumnConfig> =
  {
    orderNo: {
      name: 'Order No.',
    },
    poNumber: {
      name: 'PO Number',
    },
    status: {
      name: 'Status',
    },
    orderDate: {
      name: 'Order Date',
    },
    skuCount: {
      name: 'SKU Count',
    },
    customerName: {
      name: 'Customer Name',
      field: 'avatarNameStatus',
    },
    netOrderValue: {
      name: 'Net Order Value',
    },
    invoiceNo: {
      name: 'Invoice No.',
    },
    invoiceValue: {
      name: 'Invoice Value',
    },
  };
