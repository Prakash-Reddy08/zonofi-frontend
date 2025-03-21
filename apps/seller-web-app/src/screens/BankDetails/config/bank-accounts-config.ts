import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const bankAccountsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  bankName: {
    name: 'Bank Name',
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
  cfa: {
    name: 'CFA',
    field: 'avatarNameStatus'
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
  },
};
