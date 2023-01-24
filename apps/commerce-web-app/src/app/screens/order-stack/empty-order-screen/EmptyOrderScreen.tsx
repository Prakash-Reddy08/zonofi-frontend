import React, { useState } from 'react';
import { SummaryHeader } from '@zonofi/commerce-order-stack';
import {
  colors,
  isFetchBaseQueryError,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatus,
  Strings,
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
import { ProductsModal } from '@zonofi/commerce-products-stack';

interface EmptyOrderScreenProps { }

export const EmptyOrderScreen: React.FC<EmptyOrderScreenProps> = () => {
  const [post, response] = useCreateOrUpdateOrderMutation();
  const [fetchLocation, fetchLocationResponse] =
    useLazyGetFulfillmentLocationsQuery();
  const navigate = useNavigate();
  const storeToken = useAppSelector(getToken);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [openModal, setOpenModal] = useState(false);

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  const navigateToOrderScreen = () => {
    navigate(`${ROUTES.ORDER_LIST}`);
  };

  const navigateToDetails = () => {
    navigate(`${ROUTES.ORDER_DETAILS_SCREEN}`);
  };

  React.useEffect(() => {
    if (
      (response.isError &&
        isFetchBaseQueryError(response.error) &&
        response.error.status === 401) ||
      (fetchLocationResponse.isError &&
        isFetchBaseQueryError(fetchLocationResponse.error) &&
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
      dispatch(addOrderRequest(response?.originalArgs?.body));
    }
  }, [response]);


  React.useEffect(() => {
    if (storeToken) {
      fetchLocation({
        principalWorkspaceId: principalWorkspaceDetails?.sellerId,
        inviteId: principalWorkspaceDetails?.inviteId,
      });
    }
  }, [storeToken]);

  React.useEffect(() => {
    if (fetchLocationResponse?.isSuccess)
      post({
        body: {
          documentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
          customerId: principalWorkspaceDetails?.inviteId,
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
          sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
          customerWorkspaceId: principalWorkspaceDetails?.customerId,
        },
        workspaceId: principalWorkspaceDetails.sellerId,
      });
  }, [fetchLocationResponse]);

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
