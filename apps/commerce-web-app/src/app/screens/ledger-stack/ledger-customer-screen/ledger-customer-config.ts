import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const LedgerCustomerConfig: Record<any, ColumnConfig> = {
  // sNo: {
  //   name: 'S No.',
  // },
  customerName: {
    name: 'Customer Name',
    field: 'component',
    sortField: 'customerName',
  },
  customerCode: {
    name: 'Customer Code',
  },
  creditLimit: {
    name: 'Credit Limit',
    alignment: 'flex-end',
    sortField: 'creditLimit',
  },
  outstandingAmt: {
    name: 'Outstanding Amount',
    alignment: 'flex-end',
    sortField: 'outstanding',
  },
  lastUpdatedDate: {
    name: 'Last Updated Date',
    sortField: 'updatedDate',
  },
  actions: {
    name: '',
    isComponent: true,
    field: 'component',
  },
};
