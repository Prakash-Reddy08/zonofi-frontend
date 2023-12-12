import { ColumnConfig, SupportUserColumnKey } from '@zonofi/shared';

export const supportUserConfig: Record<SupportUserColumnKey, ColumnConfig> = {
  user: {
    name: 'User',
    isComponent: true,
  },
  email: {
    name: 'Email ID',
    field: 'email',
  },
  assignedCustomers: {
    name: 'Assigned Customers',
  },
  manage: {
    name: '',
    field: 'NavigateLink',
    alignment: 'flex-end'
  },
  actions: {
    name: '',
    flexDirection: 'row-reverse',
  },
};
