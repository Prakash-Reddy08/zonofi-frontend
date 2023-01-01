import { EmptyOrderHeader } from '@zonofi/commerce-order-stack';
import { colors, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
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

interface EmptyOrderScreenProps {}

export const EmptyOrderScreen: React.FC<EmptyOrderScreenProps> = () => {
  const [post, response] = useCreateOrderMutation();
  const [fetchUser, userResponse] = useLazyGetUserQuery();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const workspaceId = searchParams.get('wid');
  const customerInviteId = searchParams.get('cid');
  const navigate = useNavigate();
  const tokenValue = useAppSelector(getToken);
  const order = useAppSelector(getActiveOrder);
  console.log(order, 'order');
  const navigateToProductList = () => {
    navigate(ROUTES.PRODUCTS_LIST_SCREEN, {
      state: {
        workspaceId: workspaceId,
      },
    });
  };

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    if (tokenValue) fetchUser();
  }, [tokenValue]);

  React.useEffect(() => {
    if (userResponse?.isSuccess) {
      post({
        body: {
          documentDate: '2021-11-11T10:11:32.622Z',
          customerId: customerInviteId,
          status: 'PaymentAuthorized',
          orderMetaData: {
            refOrderNumber: 'testingEmptyOrder004',
            suggestedOrderNumber: 'testingBilledSug001',
            erpOrderNumber: 'string',
            erpOrderDate: '2021-11-11',
            generationType: 'S',
          },
          orderLine: [],
        },
        workspaceId: workspaceId,
      });
    }
  }, [userResponse]);

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
    >
      {response.isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <EmptyOrderHeader />
          <AddOrderButton navigate={navigateToProductList} />
        </>
      )}
    </LinearGradientCard>
  );
};
