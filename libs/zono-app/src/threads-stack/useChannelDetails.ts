import {
  getAppliedFilters,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { InviteUserType } from '../types';

export const useChannelDetails = () => {
  const channel = useAppSelector(getCurrentChannel);
  const workSpaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const loggedInUserType = useGetLoggedInUserType();
  const isSalesOrPricipal = loggedInUserType !== InviteUserType.DISTRIBUTOR;
  const isPrincipal = loggedInUserType === InviteUserType.PRINCIPAL;
  const isSales = loggedInUserType === InviteUserType.SALES.toLowerCase();
  return {
    channel,
    workSpaceId,
    selectedPrincipalAccount,
    userData,
    isSalesOrPricipal,
    isPrincipal,
    isSales,
    appliedFilters,
    loggedInUserType,
  };
};
