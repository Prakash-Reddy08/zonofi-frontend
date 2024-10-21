import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';

interface Params {
  paymentId: string;
}

export const useGetPaymentDetails = ({ paymentId }: Params) => {
  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    if (paymentId) {
      fetch({
        paymentId,
        includeSettlement: true,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        workspaceId: selectedPrincipal?.inviteId || workspaceId,
      });
    }
  }, []);

  return {
    response,
  };
};
