import { ColumnConfig, SupportUserManageAccessColumnKey } from '../model';

export const supportUserManageAccessConfig: Record<
  SupportUserManageAccessColumnKey,
  ColumnConfig
> = {
  checkBox: {
    name: '',
    field: 'checkbox',
    isCheckboxField: true,
  },
  access: {
    name: 'Access',
    field: 'avatarName',
  },
  role: {
    name: 'Role',
    field: 'NavigateLink',
  },
  expiryDate: {
    name: 'Expiry Date',
  },
  accountStatus: {
    name: 'Account Status',
  },
  action: {
    name: '',
    field: 'component',
  },
};
