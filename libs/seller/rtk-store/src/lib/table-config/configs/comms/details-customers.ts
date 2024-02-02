import { ColumnConfig, CommsDetailsCustomersColumnKey } from '@zonofi/shared';

export const commsDetailsCustomerConfig: Record<
  CommsDetailsCustomersColumnKey,
  ColumnConfig
> = {
  customerName: { name: 'Customer Name', field: 'avatarNameStatus' },
  customerCode: { name: 'Customer ID' },
  city: { name: 'City' },
  state: { name: 'State' },
  action: { name: '' },
};
