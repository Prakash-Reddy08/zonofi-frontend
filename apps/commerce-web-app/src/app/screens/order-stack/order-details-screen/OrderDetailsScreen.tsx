import { colors, LinearGradientCard, OrderStatus } from '@zonofi/shared';
import React from 'react';
import {
  OrderDetailsSummary,
  OrderDetailsTable,
  OrdersFloatingNav,
} from '@zonofi/commerce-order-stack';
import {
  addToken,
  dispatch,
  getActiveOrder,
  getToken,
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
  const workspaceId = searchParams?.get('swid') || orderDetails?.sellerWorkspaceId;
  const orderId = parseInt(searchParams?.get('oid')) || orderDetails?.id;
  const navigate = useNavigate();
  const token = searchParams.get('token');
  const tokenValue = useAppSelector(getToken);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);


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
    if (workspaceId && orderId && tokenValue) {
      fetch({
        workspaceId: workspaceId,
        orderId: orderId,
      });
    }
  }, [workspaceId, tokenValue]);

  const navigateToProducts = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: workspaceId,
      },
    });
  };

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
        navigate={() =>
          navigate(
            `${ROUTES.ORDER_LIST}?swid=${orderDetails?.sellerWorkspaceId}&cwid=${orderDetails.customerWorkspaceId}`
          )
        }
      />
      <OrderDetailsTable
        orderStatus={orderStatus}
        orderlineData={response?.data?.orderLine}
      />

      {!['Billed', 'Confirmed'].includes(response?.data?.status) && <OrdersFloatingNav navigateToProducts={navigateToProducts} />}
    </LinearGradientCard>
  );
};
