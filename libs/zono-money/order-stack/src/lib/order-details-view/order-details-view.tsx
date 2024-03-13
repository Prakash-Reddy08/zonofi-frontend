import { PoOrderDetailsResponse } from '@zonofi/zono-money-store';
import React, { useState } from 'react';
import UserDetails from '../user-details/user-details';
import OrderSummary from '../order-summary/order-summary';
import { getFormattedAmount } from '@zonofi/shared';
import OrderDetails from '../order-details/order-details';
import { OrderProductsList } from '../order-products-list/order-products-list';
import OrderHistory from '../order-history/order-history';

interface OrderDetailsViewProps {
  orderData: PoOrderDetailsResponse;
  getOrder: () => void;
}

export const OrderDetailsView: React.FC<OrderDetailsViewProps> = ({
  orderData,
  getOrder,
}) => {
  const [selectedTab, setSelectedTab] = useState('details');

  const tabs: Record<string, JSX.Element> = {
    details: <OrderDetails orderData={orderData} />,
    products: <OrderProductsList getOrder={getOrder} orderData={orderData} />,
    history: <OrderHistory orderId={orderData?.lines[0]?.orderId || 0} />,
  };

  return (
    <div className="container" style={{ height: '100%' }}>
      <UserDetails variant="order" />
      <OrderSummary
        skuCount={orderData?.skuCount || ''}
        schemeSavings={getFormattedAmount(Number(orderData?.discount))}
        netOrderValue={getFormattedAmount(Number(orderData?.totalWithTax))}
        tabs={Object.keys(tabs)}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        status={orderData?.orderState || ''}
      />
      {tabs[selectedTab]}
    </div>
  );
};
