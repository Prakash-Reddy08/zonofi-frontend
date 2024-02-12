import React, { useEffect, useMemo, useState } from 'react';
import { OrderSummary } from '@zonofi/comms-threads-stack';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetOrderDetailsMutation,
} from '@zonofi/seller-rtk-store';
import './order-drawer.scss';
import { getFormattedAmount } from '@zonofi/shared';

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
  const [selectedTab, setSelectedTab] = useState('details');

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

  const orderData = useMemo(() => response?.data, [response]);

  const tabs = {
    details: <div>details</div>,
    products: <div>products</div>,
    statusHistory: <div>status history</div>,
  };

  return (
    <div className="order-drawer">
      <OrderSummary
        status={orderData?.status || ''}
        skuCount={orderData?.skucount.toString() || ''}
        schemeSavings={getFormattedAmount(Number(orderData?.discount))}
        netOrderValue={getFormattedAmount(Number(orderData?.subTotalWithTax))}
        tabs={Object.keys(tabs)}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        onClose={onClose}
      />
      {tabs[selectedTab]}
    </div>
  );
};
