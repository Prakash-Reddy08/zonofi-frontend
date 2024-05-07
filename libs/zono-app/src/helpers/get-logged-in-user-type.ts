import {
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { InviteUserType, LoggedInUserType } from '../types';

export const useGetLoggedInUserType = (): LoggedInUserType => {
  const userData = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);

  if (userData.inviteUserType === InviteUserType.CFA) {
    return LoggedInUserType.CFA;
  }

  if (userData.inviteUserType === InviteUserType.SALES) {
    return LoggedInUserType.SALES;
  }

  if (workspaceData.isBuyer && workspaceData.isSeller)
    return LoggedInUserType.DISTRIBUTOR;

  return workspaceData.isSeller
    ? LoggedInUserType.PRINCIPAL
    : LoggedInUserType.DISTRIBUTOR;
};
