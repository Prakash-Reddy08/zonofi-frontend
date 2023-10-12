import { SupportCustomersColumnKey, ColumnConfig } from '@zonofi/shared';

export const supportCustomers: Record<SupportCustomersColumnKey, ColumnConfig> =
  {
    customerName: { name: 'Customer Name', field: 'avatarName' },

    customerCode: { name: 'Customer Code' },
    role: { name: 'Role' },
    select: { name: '', field: 'textWithImage' },
  };
