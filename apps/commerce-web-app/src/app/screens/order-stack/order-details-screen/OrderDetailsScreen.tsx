import { colors, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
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
  useLazyGetPrincipalLedgerBalanceQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import moment from 'moment';

interface OrderDetailsScreenProps {}

export const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = () => {
  const orderStatus = 'draft';
  const [searchParams] = useSearchParams();
  const [fetchLocation, locationResponse] =
    useLazyGetFulfillmentLocationsQuery();
  const orderDetails = useAppSelector(getActiveOrder);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId =
    searchParams?.get('swid') || principalWorkspaceDetails?.sellerId;
  const orderId = parseInt(searchParams?.get('oid')) || orderDetails?.id;
  const customerInviteId =
    principalWorkspaceDetails?.inviteId || searchParams.get('cid');
  const navigate = useNavigate();
  const token = searchParams.get('token');
  const tokenValue = useAppSelector(getToken);
  const [fetch, response] = useLazyGetOrderDetailQuery();
  const [fetchPrincipalLedger, principalLedgerResponse] =
    useLazyGetPrincipalLedgerBalanceQuery();

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    fetchLocation({
      principalWorkspaceId: workspaceId,
      inviteId: customerInviteId,
    });
  }, [workspaceId, customerInviteId]);

  React.useEffect(() => {
    fetchPrincipalLedger({
      workspaceId: principalWorkspaceDetails?.customerId,
      params: {
        partyWorkspaceId: principalWorkspaceDetails?.id,
        fromDate: moment(orderDetails?.createdAt).format('DD/MM/YYYY'),
        toDate: moment(orderDetails?.createdAt).format('DD/MM/YYYY'),
      },
    });
  }, [principalWorkspaceDetails, orderDetails]);

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    if (
      //@ts-ignore
      (response?.isError && response.error.status === 401) ||
      (principalLedgerResponse.isError &&
        //@ts-ignore
        principalLedgerResponse.error.status === 401) ||
      //@ts-ignore
      (locationResponse.isError && locationResponse.error.status === 401)
    ) {
      sendMessageToMainApp({
        tokenExpired: true,
      });
    }
    if (response?.isSuccess) {
      sendMessageToMainApp({
        commerceWeb: {
          ...response,
          customerId: principalWorkspaceDetails?.customerId,
        },
      });
    }
  }, [
    response,
    principalWorkspaceDetails,
    principalLedgerResponse,
    locationResponse,
  ]);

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
      {response.isFetching ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <OrderDetailsSummary
            orderStatus={orderStatus}
            orderDetails={response?.data}
            outstandingAmount={Math.abs(
              principalLedgerResponse.data?.closingBalance ?? 0
            )}
            navigate={() =>
              navigate(
                `${ROUTES.ORDER_LIST}?swid=${principalWorkspaceDetails?.sellerId}&cwid=${principalWorkspaceDetails.customerId}&type=${principalWorkspaceDetails?.type}&cid=${principalWorkspaceDetails?.inviteId}`
              )
            }
          />
          <OrderDetailsTable
            orderStatus={response.data?.status}
            orderlineData={response?.data?.orderLine}
          />
        </>
      )}
      {!['Billed', 'Confirmed', 'WaitingForCNF'].includes(
        response?.data?.status
      ) && <OrdersFloatingNav navigateToProducts={navigateToProducts} />}
    </LinearGradientCard>
  );
};
