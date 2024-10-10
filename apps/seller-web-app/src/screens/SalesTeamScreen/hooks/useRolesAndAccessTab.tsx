import {
  getWorkspace,
  Permission,
  useAppSelector,
  useGetRoleByIDsMutation,
} from '@zonofi/seller-rtk-store';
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

  const getSecondColumnData = () => {
    const data = [];
    let readAccess = 0;
    let writeAccess = 0;
    for (let i = 1; i < userPermissions.length; i = i + 2) {
      data.push({
        role: userPermissions[i].code,
      });
      if (userPermissions[i].slugs?.some((x) => x.slug.includes('read'))) {
        readAccess++;
      }

      if (userPermissions[i].slugs?.some((x) => x.slug.includes('write'))) {
        writeAccess++;
      }
    }

    return { data, readAccess, writeAccess };
  };

  const getFirstColumnData = () => {
    const data = [];
    let readAccess = 0; //item?.slugs?.some((x) => x.slug.includes('read'));
    let writeAccess = 0; //item?.slugs?.some((x) => x.slug.includes('write'));
    for (let i = 0; i < userPermissions.length; i = i + 2) {
      data.push({
        role: userPermissions[i].code,
      });

      if (userPermissions[i].slugs?.some((x) => x.slug.includes('read'))) {
        readAccess++;
      }

      if (userPermissions[i].slugs?.some((x) => x.slug.includes('write'))) {
        writeAccess++;
      }
    }

    return { data, readAccess, writeAccess };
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
    getSecondColumnData,
    getFirstColumnData,
  };
};
