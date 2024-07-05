import {
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const useChannelDetails = () => {
  const channel = useAppSelector(getCurrentChannel);
  const workSpaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);

  return {
    channel,
    workSpaceId,
    selectedPrincipalAccount,
    userData,
  };
};
