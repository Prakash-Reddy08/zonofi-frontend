import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const upiIdsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  upiId: {
    name: 'UPI ID',
    // field: 'textWithImage',
  },
  phoneNumber: {
    name: 'Phone Number',
  },
  upiHolderName: {
    name: 'UPI Account Holder Name',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
  },
};
