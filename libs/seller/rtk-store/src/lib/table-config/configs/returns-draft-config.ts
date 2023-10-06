import { ColumnConfig, ReturnsDraftColumnKey } from '@zonofi/shared';

export const returnsDraftConfig: Record<ReturnsDraftColumnKey, ColumnConfig> = {
  returnOrderNo: { name: 'Return Order No.', field: 'multiLine' },
  erpOrderNumber: { name: 'Return ERP No.' },
  returnCoNo: { name: 'Return CO No.' },
  createdDate: {
    name: 'Created Date',
    sortField: 'date',
  },
  status: {
    name: 'Status',
    field: 'multiLine',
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
    alignment: 'flex-end',
  },
};
