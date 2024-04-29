import React, { useState } from 'react';
import { OrderSummaryHeader } from '@zonofi/commerce-order-stack';
import { LinearGradientCard, LoadingSpinner, Strings } from '@zonofi/shared';
import { AddOrderButton } from '@zonofi/commerce-order-stack';
import {
  useAppSelector,
  getToken,
  useLazyGetFulfillmentLocationsQuery,
  getPrincipalWorkspaceDetails,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import { View } from 'react-native';
import { ProductsModal } from '@zonofi/commerce-products-stack';

export const EmptyOrderScreen: React.FC = () => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const navigate = useNavigate();
  const storeToken = useAppSelector(getToken);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [openModal, setOpenModal] = useState(false);

  const navigateToOrderScreen = () => {
    navigate(`${ROUTES.PRINCIPAL_ORDER_LIST}`);
  };

  const navigateToDetails = () => {
    navigate(`${ROUTES.PRINCIPAL_ORDER_DETAILS_SCREEN}`);
  };

  const fetchFulfillmentAndCreateOrder = async () => {
    await fetchLocation({
      principalWorkspaceId: principalWorkspaceDetails?.sellerId,
      inviteId: principalWorkspaceDetails?.inviteId,
    })
      .unwrap()
      .then(() => {
        post({
          sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
          body: {
            customerId: principalWorkspaceDetails?.inviteId,
            sellerWorkspaceId: principalWorkspaceDetails.sellerId,
            lines: [],
          },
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
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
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
