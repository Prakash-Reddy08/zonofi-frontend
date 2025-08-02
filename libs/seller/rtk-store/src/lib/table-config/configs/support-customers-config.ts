import { SupportCustomersColumnKey, ColumnConfig } from '../model';

export const supportCustomers: Record<SupportCustomersColumnKey, ColumnConfig> =
  {
    customerName: { name: 'Customer Name', field: 'avatarName' },
    customerCode: { name: 'Customer Code' },
    role: { name: 'Role' },
    select: { name: '', field: 'textWithImage' },
    accountStatus: { name: 'Account Status' },
    action: {
      name: 'Actions',
      isComponent: true,
      alignment: 'flex-end',
    },
  };
