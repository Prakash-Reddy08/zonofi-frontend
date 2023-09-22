import {
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export type loggedInUserType = 'principal' | 'distributor' | 'cfa';

export const useGetLoggedInUserType = (): loggedInUserType => {
  const userData = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);
  if (userData.inviteUserType === 'CFA') {
    return 'cfa';
  }
  return workspaceData.isSeller ? 'principal' : 'distributor';
};
