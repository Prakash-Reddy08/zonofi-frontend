import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { useFocusEffect } from '@react-navigation/native';

interface Params {
  paymentId: string;
}

export const useGetPaymentDetails = ({ paymentId }: Params) => {
  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  useFocusEffect(
    React.useCallback(() => {
      if (paymentId) {
        fetch({
          paymentId,
          includeSettlement: true,
          sellerWorkspaceId:
            selectedPrincipal?.principalWorkspaceId || workspaceId,
          workspaceId: selectedPrincipal?.inviteId || workspaceId,
        });
      }
    }, [paymentId])
  );

  return {
    response,
  };
};
