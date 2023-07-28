import { getSelectedPrincipal, useAppSelector } from '@zonofi/seller-rtk-store';
import { Environment, getConfigValue } from '@zonofi/shared';

type connectedPOD = 'zonoIndiaV1' | 'pharmConnect' | 'zonoIndiaV2';

export const useGetConnectedPOD = (): connectedPOD => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const jnjPrincipalWorkspaceIds: string[] =
    getConfigValue('JNJ_PRINCIPAL_IDs')?.split(',') || [];
  const env = getConfigValue('ENV');

  if (env === Environment.PHARM_CONNECT) {
    return 'pharmConnect';
  }

  const isZonoIndiaV1 =
    env !== Environment.PHARM_CONNECT &&
    jnjPrincipalWorkspaceIds?.includes(
      selectedPrincipal?.principalWorkspaceId || ''
    );

  return isZonoIndiaV1 ? 'zonoIndiaV1' : 'zonoIndiaV2';
};
