import React from 'react';
import {
  colors,
  currencyFormat,
  LinearGradientCard,
  LoadingSpinner,
  isFetchBaseQueryError,
  Strings,
} from '@zonofi/shared';
import {
  OrderDetailsSummary,
  OrderDetailsTable,
  OrdersFloatingNav,
  SummaryHeader,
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
import { ROUTES } from '../../../navigation';

interface OrderDetailsScreenProps {}

export const OrderDetailsScreen: React.FC<OrderDetailsScreenProps> = () => {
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
        fromDate: '01/04/2022',
        toDate: '31/03/2023',
      },
    });
  }, [principalWorkspaceDetails]);

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    if (
      (response?.isError &&
        isFetchBaseQueryError(response.error) &&
        response.error.status === 401) ||
      (principalLedgerResponse.isError &&
        isFetchBaseQueryError(principalLedgerResponse.error) &&
        principalLedgerResponse.error.status === 401) ||
      (locationResponse.isError &&
        isFetchBaseQueryError(locationResponse.error) &&
        locationResponse.error.status === 401)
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

  const summaryData = [
    {
      label: Strings.TOTAL_ITEMS_COUNT,
      value: orderDetails?.totalQuantity,
      color: colors.white.color,
    },
    {
      label: Strings.ORDER_VALUE,
      value: currencyFormat.format(parseInt(orderDetails?.subTotal)),
      color: null,
    },
    {
      label: Strings.DISCOUNT,
      value: orderDetails?.discount
        ? currencyFormat.format(orderDetails?.discount)
        : 0,
      color: colors.manatee.color,
    },
    {
      label: Strings.TOTAL_ORDER_VALUE,
      value: currencyFormat.format(orderDetails?.subTotalWithTaxAmount),
      color: colors.white.color,
    },
    {
      label: Strings.TAX,
      value: currencyFormat.format(orderDetails?.taxAmount),
      color: colors.white.color,
    },
    {
      label: Strings.NET_ORDER_VALUE,
      value: currencyFormat.format(parseInt(orderDetails?.subTotalWithTax)),
      color: colors.mediumAquamarine.color,
    },
  ];

  return (
    <LinearGradientCard cardStyle={{ flex: 1 }}>
      {response.isFetching ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <SummaryHeader
            navigate={() =>
              navigate(
                `${ROUTES.ORDER_LIST}?swid=${principalWorkspaceDetails?.sellerId}&cwid=${principalWorkspaceDetails.customerId}&type=${principalWorkspaceDetails?.type}&cid=${principalWorkspaceDetails?.inviteId}&pid=${principalWorkspaceDetails?.id}`
              )
            }
            summaryData={summaryData}
          />
          <OrderDetailsSummary
            orderDetails={response?.data}
            outstandingAmount={Math.abs(
              principalLedgerResponse.data?.closingBalance ?? 0
            )}
          />
          <OrderDetailsTable
            orderStatus={response.data?.status}
            orderlineData={response?.data?.orderLine}
            workspaceId={workspaceId}
            orderId={orderId}
          />
        </>
      )}
      {!['Billed', 'Confirmed', 'WaitingForCNF'].includes(
        response?.data?.status
      ) && <OrdersFloatingNav navigateToProducts={navigateToProducts} />}
    </LinearGradientCard>
  );
};
