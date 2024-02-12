import React, { useEffect } from 'react';
import { OrderSummary } from '@zonofi/comms-threads-stack';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetOrderDetailsMutation,
} from '@zonofi/seller-rtk-store';

interface OrderDrawerProps {
  onClose: () => void;
  open: boolean;
  orderId: number;
  customerId: string;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  onClose,
  open,
  orderId,
  customerId,
}) => {
  const [fetch, response] = useGetOrderDetailsMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    if (open)
      fetch({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        orderId,
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId,
        },
      });
  }, [open]);

  return (
    <div style={{ borderRadius: 4 }}>
      <OrderSummary />
    </div>
  );
};
