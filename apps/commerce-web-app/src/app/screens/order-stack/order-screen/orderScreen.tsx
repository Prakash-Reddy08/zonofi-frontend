import React, { useState } from 'react';
import {
  OrderHeader,
  OrderList,
  RenderActionRow,
} from '@zonofi/commerce-order-stack';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';
import { Dimensions } from 'react-native';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
  const { width, height } = Dimensions.get('window');

  const getInitialStartDate = moment().subtract(29, 'days').toDate();
  const getInitialEndDate = new Date();
  const [startDate, setStartDate] = useState(getInitialStartDate);
  const [endDate, setEndDate] = useState(getInitialEndDate);
  const [sortValue, setSortValue] = useState('Show All');
  const [fetchUser, userResponse] = useLazyGetUserQuery();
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
    >
      <OrderHeader />
      <RenderActionRow
        startDate={startDate}
        endDate={endDate}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        setSortValue={setSortValue}
        sortValue={sortValue}
      />
      <OrderList
        sellerWorkspaceId={sellerWorkspaceId}
        customerWorkspaceId={customerWorkspaceId}
      />
    </LinearGradientCard>
  );
};
