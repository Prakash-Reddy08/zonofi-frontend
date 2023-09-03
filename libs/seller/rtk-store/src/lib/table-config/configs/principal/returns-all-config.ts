import { ColumnConfig, CfaReturnsAllColumnKey } from '@zonofi/shared';

export const principalReturnsConfig: Record<
  CfaReturnsAllColumnKey,
  ColumnConfig
> = {
  returnOrderNo: { name: 'Return Order No.', field: 'multiLine' },
  erpOrderNumber: { name: 'Return ERP No.' },
  returnCoNo: { name: 'Return CO No.' },
  date: {
    name: 'Submitted sDate',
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
  headDivisionName: {
    name: 'Header Division',
  },
  download: {
    name: '',
  },
};
