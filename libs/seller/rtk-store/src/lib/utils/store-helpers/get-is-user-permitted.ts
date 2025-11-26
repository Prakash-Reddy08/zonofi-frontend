import { getUserPermissions } from '../../auth/slice';
import { useAppSelector } from '../../root/root-types';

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
