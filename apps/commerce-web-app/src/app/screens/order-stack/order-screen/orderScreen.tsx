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
  useLazyListOrdersQuery,
  updatePrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { colors, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import { View } from 'react-native';

interface OrderScreenProps {
  prop1?: string;
}

export const OrderScreen: React.FC<OrderScreenProps> = () => {
  const [fetchUser] = useLazyGetUserQuery();
  const [searchParams] = useSearchParams();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  const token = searchParams.get('token');
  const customerWorkspaceId = searchParams.get('cwid');
  const inviteId = searchParams.get('eid');
  const sellerWorkspaceId = searchParams.get('swid');
  const transactionType = searchParams.get('type');
  const tokenValue = useAppSelector(getToken);
  const order = useAppSelector(getActiveOrder);
  const [isDateRange, setIsDateRange] = useState(false);

  const [fetch, response] = useLazyListOrdersQuery();

  const sendMessageToMainApp = (data: string | object) => {
    window.parent.postMessage(data, '*');
  };

  React.useEffect(() => {
    if (!response?.isFetching) {
      sendMessageToMainApp({
        orderListScreen: true,
      });
    }
  }, [response]);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    if (tokenValue) fetchUser();
  }, [tokenValue]);

  React.useEffect(() => {
    if (sellerWorkspaceId && customerWorkspaceId)
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: sellerWorkspaceId,
          customerId: customerWorkspaceId,
        })
      );
  }, [sellerWorkspaceId, customerWorkspaceId]);

  React.useEffect(() => {
    if (sellerWorkspaceId && customerWorkspaceId) {
      fetch({
        customerWorksapceId: customerWorkspaceId,
        sellerWorkspaceId: sellerWorkspaceId,
        transactionType: transactionType,
        pageSize: 75,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
      });
    }
  }, [
    customerWorkspaceId,
    sellerWorkspaceId,
    dateSelectionRange?.startDate,
    dateSelectionRange?.endDate,
  ]);

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
      cardStyle={{ flex: 1 }}
    >
      {response?.isFetching ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <OrderHeader totalRecords={response?.data?.totalRecords ?? 0} />
          <RenderActionRow
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            setIsDateRange={setIsDateRange}
            isDateRange={isDateRange}
          />
          <OrderList
            sellerWorkspaceId={sellerWorkspaceId}
            customerWorkspaceId={customerWorkspaceId}
            orderList={response?.data?.order}
            inviteId={inviteId}
          />
        </>
      )}
    </LinearGradientCard>
  );
};
