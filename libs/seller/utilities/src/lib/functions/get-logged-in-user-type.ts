import {
  getLinkedWorkspaces,
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { loggedInUserType } from '../types';

export const useGetLoggedInUserType = (): loggedInUserType => {
  const userData = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);
  // return 'super-admin';
  if (userData.role === 'support' || true) {
    return 'support';
  }
  if (userData.inviteUserType === 'CFA') {
    return 'cfa';
  }
  return workspaceData.isSeller ? 'principal' : 'distributor';
};
