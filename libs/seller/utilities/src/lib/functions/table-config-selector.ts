import {
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const UseTableConfigSelector = (screen: string) => {
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const loginType =
    principalWorkspaceDetails?.type === 'S'
      ? 'principal'
      : principalWorkspaceDetails.isCfa
      ? 'cfa'
      : 'customer';
  const configKey: any =
    screen === 'schemes'
      ? `${loginType}Schemes`
      : screen === 'orders'
      ? `${loginType}Orders`
      : 'customerSchemes';

  return useAppSelector(getConfigByTableKey(configKey));
};



