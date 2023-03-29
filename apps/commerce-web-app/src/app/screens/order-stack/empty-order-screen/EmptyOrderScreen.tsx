import React, { useState } from 'react';
import { OrderSummaryHeader } from '@zonofi/commerce-order-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  OrderStatus,
  Strings,
} from '@zonofi/shared';
import { AddOrderButton } from '@zonofi/commerce-order-stack';
import {
  dispatch,
  useAppSelector,
  getToken,
  useLazyGetFulfillmentLocationsQuery,
  addOrderRequest,
  useCreateOrUpdateOrderMutation,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { View } from 'react-native';
import { ProductsModal } from '@zonofi/commerce-products-stack';
import { checkRouteType } from '@zonofi/shared';

export const EmptyOrderScreen: React.FC = () => {
  const [post, response] = useCreateOrUpdateOrderMutation();
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const navigation = useNavigation();
  const storeToken = useAppSelector(getToken);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [openModal, setOpenModal] = useState(false);
  const routeType =  checkRouteType(
    principalWorkspaceDetails?.type ?? ''
  )
  const navigateToOrderScreen = () => {
    navigation.reset({
      // @ts-ignore
      routes: [{ name: routeType }],
    });
    // @ts-ignore
    navigation.navigate('orders');
  };

  const navigateToDetails = () => {
    navigation.reset({
      // @ts-ignore
      routes: [{ name: routeType }],
    });
    // @ts-ignore
    navigation.navigate('orderDetails');
  };

  React.useEffect(() => {
    if (response.isSuccess) {
      dispatch(addOrderRequest(response?.originalArgs?.body));
    }
  }, [response]);

  const fetchFulfillmentAndCreateOrder = async () => {
    await fetchLocation({
      principalWorkspaceId: principalWorkspaceDetails?.sellerId,
      inviteId: principalWorkspaceDetails?.inviteId,
    })
      .unwrap()
      .then((val) => {
        post({
          body: {
            documentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
            customerId: principalWorkspaceDetails?.inviteId,
            status: OrderStatus.PAYMENT_AUTHORIZED,
            fullFillmentLocationId: val?.locations?.find((x) => x.isDefault)
              ?.id,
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
            sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
            customerWorkspaceId: principalWorkspaceDetails?.customerId,
          },
          workspaceId: principalWorkspaceDetails.sellerId,
        });
      })
      .catch((err) => console.log(err, 'error'));
  };

  React.useEffect(() => {
    if (storeToken) {
      fetchFulfillmentAndCreateOrder();
    }
  }, [storeToken]);

  const summaryData = [
    { label: Strings.TOTAL_ITEMS_COUNT, value: 0 },
    { label: Strings.ORDER_VALUE, value: 0 },
    { label: Strings.DISCOUNT, value: 0 },
    { label: Strings.TOTAL_ORDER_VALUE, value: 0 },
    { label: Strings.TAX, value: 0 },
    { label: Strings.NET_ORDER_VALUE, value: 0 },
  ];

  return (
    <>
      <LinearGradientCard>
        {response.isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            <OrderSummaryHeader
              navigate={navigateToOrderScreen}
              summaryData={summaryData}
              emptyOrder={true}
            />
            <AddOrderButton openProducts={() => setOpenModal(true)} />
          </>
        )}
      </LinearGradientCard>
      {openModal && (
        <ProductsModal
          navigate={navigateToDetails}
          openModal={openModal}
          setOpenModal={setOpenModal}
          workspaceId={principalWorkspaceDetails.sellerId}
        />
      )}
    </>
  );
};
