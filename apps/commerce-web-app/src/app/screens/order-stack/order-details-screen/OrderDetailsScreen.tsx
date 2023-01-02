import { colors, LinearGradientCard } from '@zonofi/shared';
import React from 'react';
import {
  OrderDetailsSummary,
  OrderDetailsTable,
} from '@zonofi/commerce-order-stack';
import {
  getActiveOrder,
  useAppSelector,
  useLazyGetOrderDetailQuery,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';

interface OrderDetailsScreenProps {}

export const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = () => {
  const orderStatus = 'draft';
  const [searchParams] = useSearchParams();

  const orderDetails = useAppSelector(getActiveOrder);
  console.log(searchParams, 'kokate');
  const workspaceId = orderDetails?.sellerWorkspaceId;
  const orderId = orderDetails?.id;

  const [fetch, response] = useLazyGetOrderDetailQuery();

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    if (response) {
      sendMessageToMainApp({
        commereceWeb: {
          ...response,
          customerId: orderDetails?.orderRequest?.customerId,
        },
      });
    }
  }, [response]);
  React.useEffect(() => {
    if (workspaceId && orderId) {
      fetch({
        workspaceId: workspaceId,
        orderId: orderId,
      });
    }
  }, [workspaceId]);

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
      cardStyle={{ flex: 1 }}
    >
      <OrderDetailsSummary
        orderStatus={orderStatus}
        orderDetails={response?.data}
      />
      <OrderDetailsTable
        orderStatus={orderStatus}
        orderlineData={response?.data?.orderLine}
      />
    </LinearGradientCard>
  );
};
