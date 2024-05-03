import { ColumnConfig, ZoeyOrderListColumnKey } from '@zonofi/shared';

export const zoeyOrderListConfig: Record<ZoeyOrderListColumnKey, ColumnConfig> =
  {
    orderNo: {
      name: 'Order No. & Date',
    },
    // orderDate: {
    //   name: 'Order Date',
    // },
    status: {
      name: 'Status',
    },
    coNumber: {
      name: 'CO Number',
    },
    skuCount: {
      name: 'SKU Count',
    },
    customerName: {
      name: 'Order By',
      field: 'avatarNameStatus',
    },
    netOrderValue: {
      name: 'Order Amount',
    },
    action: {
      name: '',
    },
    // invoiceNo: {
    //   name: 'Invoice No.',
    // },
    // invoiceValue: {
    //   name: 'Invoice Value',
    // },
  };
