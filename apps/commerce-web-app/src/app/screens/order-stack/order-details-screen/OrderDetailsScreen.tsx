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
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetOrderDetailQuery,
  useLazyGetFulfillmentLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import { View } from 'react-native';

interface OrderDetailsScreenProps {}

export const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = () => {
  const orderStatus = 'draft';
  const [searchParams] = useSearchParams();

  const [fetchLocation, fetchLocationResponse] =
    useLazyGetFulfillmentLocationsQuery();
  const orderDetails = useAppSelector(getActiveOrder);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId =
    searchParams?.get('swid') || principalWorkspaceDetails?.sellerId;
  const orderId = parseInt(searchParams?.get('oid')) || orderDetails?.id;
  const customerInviteId = searchParams.get('cid');
  const navigate = useNavigate();
  const token = searchParams.get('token');
  const tokenValue = useAppSelector(getToken);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    console.log(workspaceId, customerInviteId, 'workspaceIdworkspaceId');
    fetchLocation({
      principalWorkspaceId: workspaceId,
      inviteId: customerInviteId,
    });
  }, []);

  const [fetch, response] = useLazyGetOrderDetailQuery();

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    if (response?.isSuccess) {
      sendMessageToMainApp({
        commerceWeb: {
          ...response,
          customerId: principalWorkspaceDetails?.customerId,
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
      <View style={{ height: 80, zIndex: 1 }}>
        <OrderDetailsSummary
          orderStatus={orderStatus}
          orderDetails={response?.data}
          navigate={() =>
            navigate(
              `${ROUTES.ORDER_LIST}?swid=${principalWorkspaceDetails?.sellerId}&cwid=${principalWorkspaceDetails.customerId}`
            )
          }
        />
      </View>
      <OrderDetailsTable
        orderStatus={orderStatus}
        orderlineData={response?.data?.orderLine}
      />

      {!['Billed', 'Confirmed', 'WaitingForCNF'].includes(
        response?.data?.status
      ) && <OrdersFloatingNav navigateToProducts={navigateToProducts} />}
    </LinearGradientCard>
  );
};
