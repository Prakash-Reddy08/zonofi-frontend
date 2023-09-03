import { ColumnConfig, CustomerReturnsAllColumnKey } from '@zonofi/shared';

export const customerReturnsConfig: Record<
  CustomerReturnsAllColumnKey,
  ColumnConfig
> = {
  returnOrderNo: { name: 'Return Order No.', field: 'multiLine' },
  erpOrderNumber: { name: 'Return ERP No.' },
  returnCoNo: { name: 'Return CO No.' },
  date: {
    name: 'Submitted Date',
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
    alignment: 'center',
  },
  cfaName: {
    name: 'CFA Name',
    field: 'avatarNameStatus',
  },
  headDivisionName: {
    name: 'Header Division',
  },
  download: {
    name: '',
  },
};
