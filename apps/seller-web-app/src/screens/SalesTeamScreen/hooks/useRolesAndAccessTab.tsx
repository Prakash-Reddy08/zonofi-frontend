import { ColumnConfig } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const useRolesAndAccess = () => {
  const config: Record<any, ColumnConfig> = {
    role: {
      name: 'Roles',
    },
    access: {
      name: 'Access',
    },
  };

  const columns = useReactTableCell(
    config,
    () => {},
    '',
    () => {},
    ''
  );

  return {
    columns,
  };
};
