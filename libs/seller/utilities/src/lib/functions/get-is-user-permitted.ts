import { useAppSelector, getUserPermissions } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export type useGetIsUserPermittedtype = boolean;

export const useGetIsUserPermitted = (
  permissions: Array<string>
): useGetIsUserPermittedtype => {
  const userPermissions = useAppSelector(getUserPermissions);

  if (
    userPermissions &&
    !permissions.some((item) => userPermissions.includes(item)) &&
    permissions.length !== 0
  ) {
    return false;
  }

  return true;
};
