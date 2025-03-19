import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const upiIdsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  upiId: {
    name: 'Upi Id',
    // field: 'textWithImage',
  },
  phoneNumber: {
    name: 'Phone Number',
  },
  upiHolderName: {
    name: 'Upi Account Holder Name',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
  },
};
