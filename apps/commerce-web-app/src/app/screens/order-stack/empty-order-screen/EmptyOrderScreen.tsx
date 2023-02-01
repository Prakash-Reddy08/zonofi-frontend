import React, { useContext, useState, useEffect } from 'react';
import { OrderSummaryHeader } from '@zonofi/commerce-order-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  OrderStatus,
  Strings,
  SharedDataContext,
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
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import moment from 'moment';
import { View } from 'react-native';
import { ProductsModal } from '@zonofi/commerce-products-stack';

export const EmptyOrderScreen: React.FC = () => {
  const [post, response] = useCreateOrUpdateOrderMutation();
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const navigate = useNavigate();
  const storeToken = useAppSelector(getToken);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [openModal, setOpenModal] = useState(false);
  const { sharedContext, setSharedContext } = useContext(SharedDataContext);

  useEffect(() => {
    setSharedContext &&
      setSharedContext({
        ...sharedContext,
        route: ROUTES.EMPTY_ORDERS_SCREEN,
        emptyOrder: true,
      });
  }, []);

  const navigateToOrderScreen = () => {
    navigate(`${ROUTES.ORDER_LIST}`);
    setSharedContext &&
      setSharedContext({
        ...sharedContext,
        route: ROUTES.ORDER_LIST,
        emptyOrder: false,
      });
  };

  const navigateToDetails = () => {
    navigate(`${ROUTES.ORDER_DETAILS_SCREEN}`);
    setSharedContext &&
      setSharedContext({
        ...sharedContext,
        route: ROUTES.ORDER_DETAILS_SCREEN,
        emptyOrder: false,
      });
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
