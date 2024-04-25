import { ColumnConfig, ZoeyOrderListColumnKey } from '../../model';

export const zoeyOrderListConfig: Record<ZoeyOrderListColumnKey, ColumnConfig> =
  {
    orderNo: {
      name: 'Order No.',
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
