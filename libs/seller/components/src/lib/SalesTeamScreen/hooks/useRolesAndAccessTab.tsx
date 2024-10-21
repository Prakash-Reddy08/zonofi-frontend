import {
  getWorkspace,
  Permission,
  useAppSelector,
  useGetRoleByIDsMutation,
} from '@zonofi/seller-rtk-store';
import { SalesManData } from './useSalesManagementTabs';
import React, { useEffect, useState } from 'react';
import { InputText, SHARED_SVGS } from '@zonofi/shared';
interface UseRolesAccessProps {
  salesManData?: SalesManData;
}
export const useRolesAndAccess = (props: UseRolesAccessProps) => {
  const { salesManData } = props;
  const workSpace = useAppSelector(getWorkspace);
  const [searchKey, setSearchKey] = useState('');
  const [userPermissions, setUserPermissions] = useState<Permission[]>([]);
  const [getPermissions, permissionsResponse] = useGetRoleByIDsMutation();

  const columnData = () => {
    const data = [];
    let readAccess = 0;
    let writeAccess = 0;
    for (let i = 0; i < userPermissions?.length; i++) {
      data.push({
        role: userPermissions[i].code,
        slugs: userPermissions[i].slugs,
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

  const InputSearch = () => {
    return (
      <InputText
        name={'search'}
        onBlur={() => {}}
        placeholder="Search Roles And Access"
        inputFieldProps={{
          style: {
            padding: '6px 12px',
          },
          onChange: (e) => {
            setSearchKey(e.target.value);
          },
        }}
        textFeildStyleProps={{ minWidth: '400px', height: '32px' }}
        endAdornment={<img alt="search-glass" src={SHARED_SVGS.searchIcon} />}
      />
    );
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
      setUserPermissions(permissionsResponse?.data?.permissions);
  }, [permissionsResponse]);

  useEffect(() => {
    if (searchKey) {
      const data = permissionsResponse?.data?.permissions?.filter(
        (permission) => permission.code.includes(searchKey)
      );
      setUserPermissions(data);
    } else {
      setUserPermissions(permissionsResponse?.data?.permissions);
    }
  }, [searchKey]);

  return {
    columnData,
    InputSearch,
  };
};
