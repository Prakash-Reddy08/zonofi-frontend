import { ColumnConfig, PrincipalUserColumnKey } from '@zonofi/shared';

export const principalUserConfig: Record<PrincipalUserColumnKey, ColumnConfig> =
  {
    user: {
      name: 'Principal',
      field: 'avatarName',
    },
    mobile: {
      name: 'Mobile Number',
    },
    email: {
      name: 'Email ID',
    },
    gst: {
      name: 'GST',
    },
    action: {
      name: 'Workspace Auth Token',
      alignment: 'flex-end',
      flexDirection: 'row',
      field: 'component',
    },
  };
