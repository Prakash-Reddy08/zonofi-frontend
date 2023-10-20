
import { ColumnConfig, AssignedCustomersColumnKey } from '@zonofi/shared';

export const assignedCustomersConfig: Record<AssignedCustomersColumnKey, ColumnConfig> = {
  customers: {
    name: 'Customers',
    isComponent: true,
  },
  roleAndExpiryDate: {
    name: 'Role / Expiry Date',
    isComponent: true,
  },
  actions: {
    name: "",
    flexDirection: 'row-reverse',
  }
};