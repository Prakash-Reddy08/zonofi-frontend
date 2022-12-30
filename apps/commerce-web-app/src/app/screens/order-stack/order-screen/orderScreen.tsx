import React, { useState } from 'react';
import {
  OrderHeader,
  OrderList,
  RenderActionRow,
} from '@zonofi/commerce-order-stack';
import moment from 'moment';
import { useSearchParams } from 'react-router-dom';
import {
  getActiveOrder,
  getToken,
  useAppSelector,
  useLazyGetUserQuery,
  dispatch,
  addToken,
} from '@zonofi/seller-rtk-store';
import { colors, LinearGradientCard } from '@zonofi/shared';

interface OrderScreenProps {
  prop1?: string;
}

export const OrderScreen: React.FC<OrderScreenProps> = () => {
  const [fetchUser] = useLazyGetUserQuery();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const customerWorkspaceId = searchParams.get('cwid');
  const sellerWorkspaceId = searchParams.get('swid');
  const tokenValue = useAppSelector(getToken);
  const order = useAppSelector(getActiveOrder);
  console.log(order, 'order');

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    if (tokenValue) fetchUser();
  }, [tokenValue]);

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
      cardStyle={{ flex: 1 }}
    >
      <OrderHeader />
      <RenderActionRow />
      <OrderList
        sellerWorkspaceId={sellerWorkspaceId}
        customerWorkspaceId={customerWorkspaceId}
      />
    </LinearGradientCard>
  );
};
