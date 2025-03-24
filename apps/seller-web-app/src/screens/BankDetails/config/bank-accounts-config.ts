import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const bankAccountsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  accountHolderName: {
    name: 'Account Holder Name',
  },
  accountNumber: {
    name: 'Account Number',
  },
  bankName: {
    name: 'Bank Name',
  },
  ifscCode: {
    name: 'IFSC Code',
  },
  cfa: {
    name: 'CFA',
    field: 'avatarNameStatus',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
  },
};
