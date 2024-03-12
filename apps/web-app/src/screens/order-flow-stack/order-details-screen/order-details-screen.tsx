import { Button, OrderStatusEnum, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  OrderDetails,
  OrderDetailsView,
  OrderEditView,
  OrderHistory,
  OrderProductsList,
} from '@zonofi/zono-money-order-stack';
import {
  PoOrderDetailsResponse,
  getCustomerInvite,
  useCheckoutOrdersMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/zono-money-store';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { StyleSheet } from 'react-native';
import '../order-flow.scss';

export const OrderDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const params = useParams();
  const { orderId } = params;
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;

  const [isEdit, setIsEdit] = useState(false);

  const [fetch, response] = useGetTrackPODetailsMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();

  const [orderData, setOrderData] = useState<PoOrderDetailsResponse>();

  const getOrder = () => {
    fetch({
      workspaceId: seller?.workspaceId,
      body: {
        includeInvoice: true,
        includeTax: true,
        pofileId: orderId,
      },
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
    if (orderData?.pofileId)
      checkout({
        customerId: inviteId,
        sellerWorkspaceId: seller?.workspaceId,
        poFileIds: [orderData?.pofileId],
      });
  };

  useEffect(() => {
    if (checkoutResponse?.isSuccess && checkoutResponse?.data?.orders?.length) {
      getOrder();
    }
  }, [checkoutResponse]);

  useEffect(() => {
    if (response?.isSuccess) {
      setOrderData(response?.data);
    }
  }, [response]);

  return (
    <div className="screen" style={{ background: colors.cultured.color }}>
      {orderData?.orderState === OrderStatusEnum.ADDING_ITEMS ? (
        <OrderEditView orderData={orderData} getOrder={getOrder} />
      ) : (
        <OrderDetailsView orderData={orderData} getOrder={getOrder} />
      )}
      {orderData?.orderState === OrderStatusEnum.ADDING_ITEMS && (
        <Button
          variant={'plain'}
          text={'Send Order'}
          disabled={isEdit}
          plainColor={
            isEdit ? theme.disabledButton.background : theme.secondary
          }
          style={styles.button}
          textStyle={[
            theme.fontConfig.bold,
            styles.buttonText,
            {
              color: isEdit ? theme.disabledButton.text : colors.white.color,
            },
          ]}
          onPress={onConfirm}
        />
      )}
    </div>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  buttonText: { fontSize: 16, textAlign: 'center' },
});
