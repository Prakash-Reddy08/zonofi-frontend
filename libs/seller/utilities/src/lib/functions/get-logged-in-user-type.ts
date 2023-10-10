import {
  getLinkedWorkspaces,
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export type loggedInUserType = 'principal' | 'distributor' | 'cfa';

export const useGetLoggedInUserType = (): loggedInUserType => {
  const userData = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);
  // console.log(workspaceData, userData, 'logged in user type');

  if (userData.inviteUserType === 'CFA') {
    return 'cfa';
  }
  if (_.isEmpty(workspaceData)) return 'principal';
  if ( workspaceData.isSeller && workspaceData.isBuyer ) return 'distributor' ;
  return workspaceData.isSeller ? 'principal' : 'distributor';
};
