import { ColumnConfig, UPIIdColumnKey } from '@zonofi/shared';

export const upiIdConfig: Record<UPIIdColumnKey, ColumnConfig> = {
  UPIId: {
    name: 'UPI ID',
  },
  phoneNumber: { name: 'Phone Number' },
  UPIAccountHolderName: {
    name: 'UPI Account Holder Name',
  },
  settings: {
    name: '',
    isActionable: true,
    isComponent: true,
    alignment: 'flex-end'
  },
};
