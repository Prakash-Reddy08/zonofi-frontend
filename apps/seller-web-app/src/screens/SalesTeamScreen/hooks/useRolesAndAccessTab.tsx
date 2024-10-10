import {
  ColumnConfig,
  getWorkspace,
  Permission,
  useAppSelector,
  useGetRoleByIDsMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SalesManData } from './useSalesManagementTabs';
import { useEffect, useState } from 'react';
interface UseRolesAccessProps {
  salesManData?: SalesManData;
}
export const useRolesAndAccess = (props: UseRolesAccessProps) => {
  const { salesManData } = props;
  const workSpace = useAppSelector(getWorkspace);
  const [userPermissions, setUserPermissions] = useState<Permission[]>([]);
  const [getPermissions, permissionsResponse] = useGetRoleByIDsMutation();

  const config: Record<any, ColumnConfig> = {
    role: {
      name: '',
    },
    access: {
      name: '',
    },
    secondTimeRole: {
      name: '',
    },
    secondTimeAccess: {
      name: '',
    },
  };

  const columns = useReactTableCell(
    config,
    () => {},
    '',
    () => {},
    ''
  );

  const getColumnData = () => {
    const data = [];
    for (let i = 0; i < userPermissions.length; i = i + 2) {
      data.push({
        role: userPermissions[i].code,
        secondTimeRole: userPermissions[i + 1].code,
      });
    }

    if (userPermissions.length % 2 !== 0) {
      const len = userPermissions.length - 1;
      data.push({
        role: userPermissions[len].code,
        secondTimeRole: userPermissions[len].code,
      });
    }

    return data;
  };

  useEffect(() => {
    getPermissions({
      isSeller: workSpace.isSeller,
      isBuyer: workSpace.isBuyer,
      roleIds: salesManData.userRole.map((role) => role.roleId),
    });
  }, []);

  useEffect(() => {
    if (permissionsResponse.isSuccess)
      setUserPermissions(permissionsResponse.data.permissions);
  }, [permissionsResponse]);

  return {
    columns,
    getColumnData,
  };
};
