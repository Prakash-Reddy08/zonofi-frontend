import {
  Button,
  OrderStatusEnum,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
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
  useCheckoutOrdersMutation,
  useGetOrderDetailsMutation,
} from '@zonofi/zono-money-store';
import { useAppSelector } from '@zonofi/zono-money-helpers';

export const OrderDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const params = useParams();
  const { orderId } = params;
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;

  const [selectedTab, setSelectedTab] = useState('details');
  const [isEdit, setIsEdit] = useState(false);

  const [fetch, response] = useGetOrderDetailsMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();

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
        getOrder={getOrder}
        orderData={orderData}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
      />
    ),
    history: <OrderHistory orderId={Number(orderId)} />,
  };

  const onConfirm = () => {
    if (orderData?.poFile?.id)
      checkout({
        customerId: inviteId,
        sellerWorkspaceId: seller?.workspaceId,
        poFileIds: [orderData?.poFile?.id],
      });
  };

  useEffect(() => {
    if (checkoutResponse?.isSuccess && checkoutResponse?.data?.orders?.length) {
      getOrder();
    }
  }, [checkoutResponse]);

  return (
    <div
      style={{
        background: colors.cultured.color,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        height: '100vh',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          height:
            orderData?.status === OrderStatusEnum.ADDING_ITEMS ? '94%' : '100%',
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
      {orderData?.status === OrderStatusEnum.ADDING_ITEMS && (
        <Button
          variant={'plain'}
          text={'Confirm'}
          disabled={isEdit}
          plainColor={
            isEdit ? theme.disabledButton.background : theme.secondary
          }
          style={{
            paddingVertical: 18,
            borderTopLeftRadius: 4,
            borderTopRightRadius: 4,
          }}
          textStyle={[
            theme.fontConfig.bold,
            {
              fontSize: 16,
              textAlign: 'center',
              color: isEdit ? theme.disabledButton.text : colors.white.color,
            },
          ]}
          onPress={onConfirm}
        />
      )}
    </div>
  );
};
