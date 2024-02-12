import React, { useEffect, useMemo, useState } from 'react';
import { OrderSummary, ProductCard } from '@zonofi/comms-threads-stack';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetOrderDetailsMutation,
} from '@zonofi/seller-rtk-store';
import './order-drawer.scss';
import { getFormattedAmount } from '@zonofi/shared';
import { OrderActionButton } from './order-action-button';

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

  const productsList = Array(10).fill(0);
  const ProductDetails = () => (
    <>
      {productsList.map((item) => (
        <ProductCard />
      ))}
    </>
  );

  const tabs = {
    details: <div>details</div>,
    products: <ProductDetails />,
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
      <div className="tab-container">
        <div className="selected-tab">{tabs[selectedTab]}</div>
        <OrderActionButton />
      </div>
    </div>
  );
};
