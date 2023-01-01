import { EmptyOrderHeader } from '@zonofi/commerce-order-stack';
import {
  colors,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatus,
} from '@zonofi/shared';
import React from 'react';
import { AddOrderButton } from '@zonofi/commerce-order-stack';
import {
  addToken,
  dispatch,
  useCreateOrderMutation,
  useLazyGetUserQuery,
  useAppSelector,
  getToken,
  getActiveOrder,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../../navigation/routes';
import moment from 'moment';
import { View } from 'react-native';

interface EmptyOrderScreenProps {}

export const EmptyOrderScreen: React.FC<EmptyOrderScreenProps> = () => {
  const [post, response] = useCreateOrderMutation();
  const [fetchUser, userResponse] = useLazyGetUserQuery();
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get('wid');
  const customerInviteId = searchParams.get('cid');
  const navigate = useNavigate();
  const tokenValue = useAppSelector(getToken);

  const navigateToProductList = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: workspaceId,
      },
    });
  };

  React.useEffect(() => {
    if (tokenValue) {
      post({
        body: {
          documentDate: moment().format('YYYY-MM-DD'),
          customerId: customerInviteId,
          status: OrderStatus.PAYMENT_AUTHORIZED,
          orderMetaData: {
            refOrderNumber: 'testingEmptyOrder' + Math.floor(Math.random() * 4),
            suggestedOrderNumber: 'testingBilledSug001',
            erpOrderNumber: 'string',
            erpOrderDate: moment().format('YYYY-MM-DD'),
            generationType: 'S',
          },
          orderLine: [],
        },
        workspaceId: workspaceId,
      });
    }
  }, [tokenValue]);

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
    >
      {response.isLoading ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <EmptyOrderHeader />
          <AddOrderButton navigate={navigateToProductList} />
        </>
      )}
    </LinearGradientCard>
  );
};
