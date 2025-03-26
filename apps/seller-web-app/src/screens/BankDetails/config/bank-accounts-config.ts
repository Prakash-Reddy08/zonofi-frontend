import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const bankAccountsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  bankName: {
    name: 'Bank Name',
    field: 'textWithImage',
  },
  accountNumber: {
    name: 'Account Number',
  },
  accountHolderName: {
    name: 'Account Holder Name',
  },
  ifscCode: {
    name: 'IFSC Code',
  },
  alias: {
    name: 'Alias',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
    field: 'component',
  },
};
