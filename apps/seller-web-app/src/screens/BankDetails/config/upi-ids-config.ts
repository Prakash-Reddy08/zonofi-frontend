import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const upiIdsConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  phoneNumber: {
    name: 'Phone Number',
  },
  upiId: {
    name: 'UPI ID',
    // field: 'textWithImage',
  },
  upiHolderName: {
    name: 'UPI Account Holder Name',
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
