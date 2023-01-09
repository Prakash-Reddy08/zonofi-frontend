import { EmptyOrderHeader } from '@zonofi/commerce-order-stack';
import {
  colors,
  isFetchBaseQueryError,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatus,
} from '@zonofi/shared';
import React from 'react';
import { AddOrderButton } from '@zonofi/commerce-order-stack';
import {
  dispatch,
  useAppSelector,
  useLazyGetFulfillmentLocationsQuery,
  addOrderRequest,
  useCreateOrUpdateOrderMutation,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import moment from 'moment';
import { View } from 'react-native';



export const EmptyOrderScreen: React.FC = () => {
  const [post, response] = useCreateOrUpdateOrderMutation();
  const [fetchLocation, fetchLocationResponse] =
    useLazyGetFulfillmentLocationsQuery();


  const navigate = useNavigate();

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const navigateToProductList = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: principalWorkspaceDetails?.sellerWorkspaceId,
      },
    });
  };
  const navigateToOrderScreen = () => {
    navigate(
      `${ROUTES.ORDER_SCREEN}`
    );
  };

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    if (
      (response.isError && isFetchBaseQueryError(response.error) && response.error.status === 401) ||
      (fetchLocationResponse.isError && isFetchBaseQueryError(fetchLocationResponse.error) && fetchLocationResponse.error.status === 401)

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
      dispatch(addOrderRequest(response?.originalArgs?.body));
    }
  }, [response]);

  React.useEffect(() => {
    fetchLocation({
      principalWorkspaceId: principalWorkspaceDetails?.sellerWorkspaceId,
      inviteId: principalWorkspaceDetails?.inviteId,
    });
  }, [principalWorkspaceDetails])


  React.useEffect(() => {
    if (fetchLocationResponse?.isSuccess)
      post({
        body: {
          documentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
          customerId: principalWorkspaceDetails.inviteId,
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
          sellerWorkspaceId: principalWorkspaceDetails.sellerWorkspaceId,
          customerWorkspaceId: principalWorkspaceDetails?.customerWorkspaceId,
        },
        workspaceId: principalWorkspaceDetails.sellerWorkspaceId,
      });
  }, [fetchLocationResponse]);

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
          <EmptyOrderHeader navigate={navigateToOrderScreen} />
          <AddOrderButton navigate={navigateToProductList} />
        </>
      )}
    </LinearGradientCard>
  );
};
