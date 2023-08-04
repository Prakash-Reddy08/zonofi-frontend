import {
  getLinkedWorkspaces,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export type loggedInUserType = 'principal' | 'distributor' | 'cfa';

export const useGetLoggedInUserType = (): loggedInUserType => {
  const userData = useAppSelector(getUserData);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);

  if (userData.inviteUserType === 'CFA') {
    return 'cfa';
  }

  return _.isEmpty(linkedWorkSpaces) ? 'principal' : 'distributor';
};
