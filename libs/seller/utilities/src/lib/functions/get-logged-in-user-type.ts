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
  if (!workspaceData.id && userData.role === 'admin') {
    return 'super-admin';
  }
  if (!workspaceData.id && userData.role === 'support') {
    return 'support';
  }
  if (userData.inviteUserType === 'CFA') {
    return 'cfa';
  }
  if (_.isEmpty(workspaceData)) return 'principal';
  if (workspaceData.isSeller && workspaceData.isBuyer) return 'distributor';
  return workspaceData.isSeller ? 'principal' : 'distributor';
};
