import { ThemeContext, colors, getFormattedAmount } from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  OrderDetails,
  OrderHistory,
  OrderProductsList,
  OrderSummary,
  UserDetails,
} from '@zonofi/zono-money-order-stack';
import {
  getCustomerInvite,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/zono-money-store';
import { useAppSelector } from '@zonofi/zono-money-helpers';

export const OrderDetailsScreen: React.FC = () => {
  const params = useParams();
  const { orderId } = params;
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;

  const [selectedTab, setSelectedTab] = useState('details');

  const [fetch, response] = useGetOrderDetailsMutation();
  const orderData = useMemo(
    () => (response?.isSuccess ? response?.data : undefined),
    [response]
  );

  const getOrder = () => {
    fetch({
      workspaceId: seller?.workspaceId,
      body: {
        includeInvoice: true,
        includeTax: true,
        includeCustomer: true,
        includePromotions: true,
        customerId: inviteId,
      },
      orderId: Number(orderId),
    });
  };

  useEffect(() => {
    getOrder();
  }, [orderId]);

  const tabs = {
    details: <OrderDetails orderData={orderData} />,
    products: (
      <OrderProductsList
        orderId={Number(orderId)}
        customerId={inviteId}
        getOrder={getOrder}
        orderData={orderData}
      />
    ),
    history: <OrderHistory orderId={Number(orderId)} />,
  };

  return (
    <div
      style={{
        background: colors.cultured.color,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        height: '100vh',
      }}
    >
      <UserDetails />
      <OrderSummary
        status={orderData?.status}
        skuCount={orderData?.skucount?.toString() || ''}
        schemeSavings={getFormattedAmount(Number(orderData?.discount))}
        netOrderValue={getFormattedAmount(Number(orderData?.totalWithTax))}
        tabs={Object.keys(tabs)}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
      {tabs[selectedTab]}
    </div>
  );
};
