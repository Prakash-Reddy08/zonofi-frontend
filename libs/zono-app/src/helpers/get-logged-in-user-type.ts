import {
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { LoggedInUserType } from '../types';

export const useGetLoggedInUserType = (): LoggedInUserType => {
  const userData = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);
  
  if (userData.inviteUserType === 'CFA') {
    return LoggedInUserType.CFA;
  }

  if (workspaceData.isBuyer && workspaceData.isSeller)
    return LoggedInUserType.DISTRIBUTOR;

  return workspaceData.isSeller
    ? LoggedInUserType.PRINCIPAL
    : LoggedInUserType.DISTRIBUTOR;
};
