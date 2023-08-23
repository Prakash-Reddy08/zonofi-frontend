import { getSelectedPrincipal, useAppSelector } from '@zonofi/seller-rtk-store';
import { Environment, getConfigValue } from '@zonofi/shared';


type ConnectedPOD = {
  pod: 'pharmConnect' | 'Zono',
  version: 1 | 2,

};

export const useGetConnectedPOD = (): ConnectedPOD => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  const env = getConfigValue('ENV');

  if (env === Environment.PHARM_CONNECT) {
    return { pod: 'pharmConnect', version: 2 };
  }

  const zonoV1PrincipalWorkspaceIds = (getConfigValue('JNJ_PRINCIPAL_IDs')?.split(',') || []);

  if (zonoV1PrincipalWorkspaceIds?.includes(selectedPrincipal?.principalWorkspaceId ?? '')) {
    return { pod: 'Zono', version: 1 };
  }

  return { pod: 'Zono', version: 2 };
};
