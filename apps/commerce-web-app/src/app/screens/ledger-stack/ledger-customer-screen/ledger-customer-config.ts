import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const LedgerCustomerConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S No.',
  },
  customerName: {
    name: 'Customer Name',
    field: 'component',
  },
  customerCode: {
    name: 'Customer Code',
  },
  creditLimit: {
    name: 'Credit Limit',
    alignment: 'flex-end',
  },
  outstandingAmt: {
    name: 'Outstanding Amount',
    alignment: 'flex-end',
  },
  lastUpdatedDate: {
    name: 'Last Updated Date',
  },
  actions: {
    name: '',
    isComponent: true,
    field: 'component',
  },
};
