import {
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';

export const useOrderDetailsFetch = (
  orderId: string,
  sellerWorkspaceId: string,
  customerId: string
) => {
  const [fetchOrder, orderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, poFileResponse] = useGetTrackPODetailsMutation();
  const isPOFile = React.useMemo(() => isNaN(Number(orderId)), [orderId]);
  const getOrder = React.useCallback(() => {
    if (!isPOFile) {
      fetchOrder({
        workspaceId: sellerWorkspaceId,
        orderId: Number(orderId),
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: customerId,
        },
      });
    } else {
      fetchPoFile({
        workspaceId: sellerWorkspaceId,
        body: {
          includeInvoice: true,
          includeTax: true,
          pofileId: orderId,
          sortBy: 'sequence',
          sortDirection: 'ASC',
        },
      });
    }
  }, [customerId, isPOFile, orderId, sellerWorkspaceId]);

  return { getOrder, orderResponse, poFileResponse };
};
