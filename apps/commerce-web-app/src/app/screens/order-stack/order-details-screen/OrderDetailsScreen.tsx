import { colors, isFetchBaseQueryError, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import {
  OrderDetailsSummary,
  OrderDetailsTable,
  OrdersFloatingNav,
} from '@zonofi/commerce-order-stack';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetOrderDetailQuery,
  useLazyGetFulfillmentLocationsQuery,
  useLazyGetPrincipalLedgerBalanceQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';


export const OrderDetailsScreen: React.FC = () => {
  const orderStatus = 'draft';
  const [fetchLocation, locationResponse] =
    useLazyGetFulfillmentLocationsQuery();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id') || searchParams.get('oid')
  const navigate = useNavigate();
  const [fetch, response] = useLazyGetOrderDetailQuery();
  const [fetchPrincipalLedger, principalLedgerResponse] =
    useLazyGetPrincipalLedgerBalanceQuery();


  React.useEffect(() => {
    fetchPrincipalLedger({
      workspaceId: principalWorkspaceDetails?.customerWorkspaceId,
      params: {
        partyWorkspaceId: principalWorkspaceDetails?.id,
        fromDate: '01/04/2022',
        toDate: '31/03/2023',
      },
    });
    fetchLocation({
      principalWorkspaceId: principalWorkspaceDetails?.sellerWorkspaceId,
      inviteId: principalWorkspaceDetails?.inviteId,
    });
  }, [principalWorkspaceDetails]);

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    if (
      (response?.isError && isFetchBaseQueryError(response.error) && response.error.status === 401) ||
      (principalLedgerResponse.isError && isFetchBaseQueryError(principalLedgerResponse?.error) &&
        principalLedgerResponse.error.status === 401) ||
      (locationResponse.isError && isFetchBaseQueryError(locationResponse?.error) && locationResponse.error.status === 401)
    ) {
      sendMessageToMainApp({
        tokenExpired: true,
      });
    }
    if (response?.isSuccess) {
      sendMessageToMainApp({
        commerceWeb: {
          ...response,
          customerId: principalWorkspaceDetails?.customerWorkspaceId,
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
    if (principalWorkspaceDetails && orderId) {
      fetch({
        workspaceId: principalWorkspaceDetails?.sellerWorkspaceId,
        orderId: parseInt(orderId),
      });
    }
  }, [principalWorkspaceDetails, orderId]);

  const navigateToProducts = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: principalWorkspaceDetails?.sellerWorkspaceId,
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
                `${ROUTES.ORDER_LIST}`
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
