import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const bankAccountsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  accountNumber: {
    name: 'Account Number',
    isComponent: true,
  },
  accountHolderName: {
    name: 'Account Holder Name',
  },
  bankName: {
    name: 'Bank Name',
  },
  ifscCode: {
    name: 'IFSC Code',
  },
  cfa: {
    name: 'CFA',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
  },
};
