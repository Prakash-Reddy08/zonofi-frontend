import { ColumnConfig, CfaReturnsAllColumnKey } from '@zonofi/shared';

export const cfaReturnsConfig: Record<CfaReturnsAllColumnKey, ColumnConfig> = {
  returnOrderNo: { name: 'Return Order No.', field: 'multiLine' },
  erpOrderNumber: { name: 'ERP Order No.' },
  date: {
    name: 'Date',
    sortField: 'date',
  },
  status: {
    name: 'Status',
    field: 'status',
  },
  returnAmt: {
    name: 'Return Goods Value ',
    sortField: 'grossTotal',
    alignment: 'flex-end',
  },
  batchCount: {
    name: 'Batch Count',
    sortField: 'batchCount',
    alignment: 'flex-end',
  },
  customerName: {
    name: 'DT Name',
    field: 'avatarNameStatus',
  },
  download: {
    name: '',
    field: '',
    isActionable: true,
    isComponent: true,
    isVisible: true,
  },
};
