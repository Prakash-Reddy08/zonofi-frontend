import {
  useAppSelector,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  useGetWhatsappTemplatesMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';

export const useTemplates = () => {
  const [getTemplatesAPI, getTemplatesResponse] =
    useGetWhatsappTemplatesMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;
    
  React.useEffect(() => {
    getTemplatesAPI({ sellerWorkspaceId, name: 'campaign' });
  }, []);
  
// const data =  getTemplatesResponse?.data?.map((campaign) => {
//     return {
//         campaignName: campaign?.name,
//         campaignDescription: campaign?.components?.
//     }
// })

  return {
    
  }

};
