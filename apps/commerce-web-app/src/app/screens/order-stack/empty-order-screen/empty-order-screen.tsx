import { EmptyOrderHeader } from '@zonofi/commerce-order-stack';
import {
  colors,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatus,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { AddOrderButton } from '@zonofi/commerce-order-stack';
import {
  addToken,
  dispatch,
  useCreateOrderMutation,
  useAppSelector,
  getToken,
  updateOrder,
  useLazyGetFulfillmentLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import moment from 'moment';
import { View } from 'react-native';
import { Console } from 'console';

interface EmptyOrderScreenProps {}

export const EmptyOrderScreen: React.FC<EmptyOrderScreenProps> = () => {
  const [post, response] = useCreateOrderMutation();
  const [fetchLocation, fetchLocationResponse] =
    useLazyGetFulfillmentLocationsQuery();
  const [searchParams] = useSearchParams();
  const [locations, setLocations] = useState([]);
  const [locationChnage, setLocationChange] = useState();
  const workspaceId = searchParams.get('wid');
  const customerInviteId = searchParams.get('cid');
  const navigate = useNavigate();
  const tokenValue = searchParams.get('token');
  const storeToken = useAppSelector(getToken);

  const navigateToProductList = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: workspaceId,
      },
    });
  };

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    sendMessageToMainApp({
      emptyOrderScreen: true,
    });
  }, []);

  React.useEffect(() => {
    fetchLocation({
      principalWorkspaceId: workspaceId,
      customerInviteId: '4d961387-b1b1-4e1f-b0a1-c702f66ce83b',
    });
  }, []);

  React.useEffect(() => {}, [locationChnage]);

  React.useEffect(() => {
    setLocations(fetchLocationResponse?.data?.locations);
    console.log(fetchLocationResponse, 'fetchLocationResponse');
  }, [fetchLocationResponse]);

  React.useEffect(() => {
    if (response.isSuccess) {
      dispatch(updateOrder(response?.originalArgs?.body));
    }
  }, [response]);

  React.useEffect(() => {
    if (!storeToken && tokenValue) {
      dispatch(addToken(tokenValue));
    }
  }, [storeToken, tokenValue]);

  React.useEffect(() => {
    if (storeToken ) {
      post({
        body: {
          documentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
          customerId: customerInviteId,
          status: OrderStatus.PAYMENT_AUTHORIZED,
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
        },
        workspaceId: workspaceId,
      });
    }
  }, [storeToken]);

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
    >
      {response.isLoading && fetchLocationResponse.isSuccess? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <EmptyOrderHeader locations={locations}  />
          <AddOrderButton navigate={navigateToProductList} />
        </>
      )}
    </LinearGradientCard>
  );
};
