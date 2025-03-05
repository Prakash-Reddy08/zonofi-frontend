import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const upiIdsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  upiId: {
    name: 'Bank Name',
    field: 'textWithImage',
  },
  phoneNumber: {
    name: 'Phone Number',
  },
  accountHolderName: {
    name: 'Account Holder Name',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
    field: 'component',
  },
};
