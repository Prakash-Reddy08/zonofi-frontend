import { ColumnConfig, SupportUserManageAccessColumnKey } from '@zonofi/shared';

export const supportUserManageAccessConfig: Record<
  SupportUserManageAccessColumnKey,
  ColumnConfig
> = {
  access: {
    name: 'Access',
    field: 'avatarName',
  },
  role: {
    name: 'Role',
    field: 'NavigateLink',
  },
  cfaLocation: {
    name: 'CFA Location',
  },
  expiryDate: {
    name: 'Expiry Date',
  },
  action: {
    name: '',
    field: 'component',
  },
};
