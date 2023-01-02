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
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';

interface OrderDetailsScreenProps { }

export const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = () => {
  const orderStatus = 'draft';
  const [searchParams] = useSearchParams();

  const orderDetails = useAppSelector(getActiveOrder);
  console.log(searchParams, 'kokate');
  const workspaceId = orderDetails?.sellerWorkspaceId;
  const orderId = orderDetails?.id;
  const navigate = useNavigate();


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
        navigate={() => navigate(`${ROUTES.ORDER_LIST}?swid=${orderDetails?.sellerWorkspaceId}&cwid=${orderDetails.customerWorkspaceId}`)}
      />
      <OrderDetailsTable
        orderStatus={orderStatus}
        orderlineData={response?.data?.orderLine}
      />
    </LinearGradientCard>
  );
};
