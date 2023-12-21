import { getSelectedPrincipal, useAppSelector } from '@zonofi/seller-rtk-store';
import { Environment, getConfigValue } from '@zonofi/shared';


type ConnectedPOD = {
  pod: 'pharmConnect' | 'zono-india' | 'zono-digital',
};

export const useGetConnectedPOD = (): ConnectedPOD => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  const env = getConfigValue('ENV');

  if (env === Environment.PHARM_CONNECT) {
    return { pod: 'pharmConnect'};
  }

  const zonoV1PrincipalWorkspaceIds = (getConfigValue('JNJ_PRINCIPAL_IDs')?.split(',') || []);

  if (zonoV1PrincipalWorkspaceIds?.includes(selectedPrincipal?.principalWorkspaceId ?? '')) {
    return { pod: 'zono-india',};
  }


  if (env === Environment.ZONO_DIGITAL) {
    return { pod: 'zono-digital' };
  }

  return { pod: 'zono-digital' };

  

 
};

