import {
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '../../../../rtk-store/src/lib/helpers/get-logged-in-user-type';

export const UseTableConfigSelector = (screen: string) => {
  const loggedInUserType = useGetLoggedInUserType();

  const loginType =
    loggedInUserType === 'principal'
      ? 'principal'
      : loggedInUserType === 'cfa'
      ? 'cfa'
      : 'customer';

  const configKey: any = `${loginType}${screen}`;

  return useAppSelector(getConfigByTableKey(configKey));
};
