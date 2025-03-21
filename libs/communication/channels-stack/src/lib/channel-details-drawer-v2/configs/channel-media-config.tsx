import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const channelMediaConfig: Record<any, ColumnConfig> = {
  name: {
    name: 'Name',
    isCheckboxField: true,
    field: 'component',
  },
  uploadedBy: {
    name: 'Uploaded by',
    field: 'avatarNameStatus',
  },
  action: {
    name: 'Actions',
    field: 'component',
    alignment: 'flex-end',
  },
};
