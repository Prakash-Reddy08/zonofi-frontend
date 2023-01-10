import React from 'react';
import { SummaryHeader } from '@zonofi/commerce-order-stack';
import {
  colors,
  isFetchBaseQueryError,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatus,
} from '@zonofi/shared';
import { AddOrderButton } from '@zonofi/commerce-order-stack';
import {
  addToken,
  dispatch,
  useAppSelector,
  getToken,
  useLazyGetFulfillmentLocationsQuery,
  addOrderRequest,
  updatePrincipalWorkspaceDetails,
  useCreateOrUpdateOrderMutation,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import moment from 'moment';
import { View } from 'react-native';

interface EmptyOrderScreenProps { }

export const EmptyOrderScreen: React.FC<EmptyOrderScreenProps> = () => {
  const [post, response] = useCreateOrUpdateOrderMutation();
  const [fetchLocation, fetchLocationResponse] =
    useLazyGetFulfillmentLocationsQuery();
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get('wid');
  const principalId = searchParams.get('pid');
  const customerInviteId = searchParams.get('cid');
  const customerWorkspaceId = searchParams.get('cwid');
  const transactionType = searchParams.get('type');
  const navigate = useNavigate();
  const tokenValue = searchParams.get('token');
  const storeToken = useAppSelector(getToken);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const navigateToProductList = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: workspaceId,
      },
    });
  };
  const navigateToOrderScreen = () => {
    navigate(
      `${ROUTES.ORDER_SCREEN}?cwid=${principalWorkspaceDetails.customerId}&swid=${principalWorkspaceDetails.sellerId}&type=${principalWorkspaceDetails.type}`
    );
  };

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    if (
      (response.isError && isFetchBaseQueryError(response.error) && response.error.status === 401) ||
      (fetchLocationResponse.isError && isFetchBaseQueryError(fetchLocationResponse.error) &&
        fetchLocationResponse.error.status === 401)
    ) {
      sendMessageToMainApp({
        tokenExpired: true,
      });
    }
    sendMessageToMainApp({
      emptyOrderScreen: true,
    });
  }, [fetchLocationResponse, response]);

  React.useEffect(() => {
    if (response.isSuccess) {
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: response?.originalArgs?.body?.sellerWorkspaceId,
          customerId: customerWorkspaceId,
          type: transactionType || 'P',
          inviteId: customerInviteId,
          id: principalId,
        })
      );
      dispatch(addOrderRequest(response?.originalArgs?.body));
    }
  }, [response]);

  React.useEffect(() => {
    if (tokenValue) {
      dispatch(addToken(tokenValue));
    }
  }, [storeToken, tokenValue]);

  React.useEffect(() => {
    if (storeToken) {
      fetchLocation({
        principalWorkspaceId: workspaceId,
        inviteId: customerInviteId,
      });
    }
  }, [storeToken]);

  React.useEffect(() => {
    if (fetchLocationResponse?.isSuccess)
      post({
        body: {
          documentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
          customerId: customerInviteId,
          status: OrderStatus.PAYMENT_AUTHORIZED,
          fullFillmentLocationId: fetchLocationResponse?.data?.locations?.find(
            (x) => x.isDefault
          )?.id,
          orderMetaData: {
            refOrderNumber:
              'testingEmptyOrder' + Math.floor(Math.random() * 486),
            suggestedOrderNumber: 'testingBilledSug001',
            erpOrderNumber: `${moment()
              .format('MMM')
              .toUpperCase()}${moment().format('YYYY')}_${Math.floor(
                Math.random() * 486
              )}`,
            erpOrderDate: moment().format('YYYY-MM-DD'),
            generationType: 'S',
          },
          orderLine: [],
          sellerWorkspaceId: workspaceId,
          customerWorkspaceId: principalWorkspaceDetails?.customerId,
        },
        workspaceId: workspaceId,
      });
  }, [fetchLocationResponse]);

  const summaryData = [
    { label: 'Total Items Count', value: 0, color: null },
    { label: 'Order Value', value: 0, color: null },
    { label: 'Discount', value: 0, color: null },
    { label: 'Total Order Value', value: 0, color: null },
    { label: 'TAX', value: 0, color: null },
    { label: 'Net Order Value', value: 0, color: null },
  ];

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
    >
      {response.isLoading && fetchLocationResponse.isSuccess ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <SummaryHeader
            navigate={navigateToOrderScreen}
            summaryData={summaryData}
          />
          <AddOrderButton navigate={navigateToProductList} />
        </>
      )}
    </LinearGradientCard>
  );
};
