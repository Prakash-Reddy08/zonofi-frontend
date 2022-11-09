import {
  getCustomerInvoiceItemData,
  getWorkspaceId,
  PaymentList,
  useGetCustomerPaymentsMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { colors, LoadingSpinner, Strings } from '@zonofi/shared';
import { areNil } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CustomerPaymentItem from '../customer-payment-item/customer-payment-item';

/* eslint-disable-next-line */
export interface CustomerPaymentListProps {
  navigate: (id: string) => void;
  includeInviteId?: boolean;
  dateFilterDates: { startDate: string; endDate: string };
}

export const CustomerPaymentList: React.FC<CustomerPaymentListProps> = ({
  navigate,
  includeInviteId = false,
  dateFilterDates,
}) => {
  const [getPaymentDetailsRequest, getPaymentDetailsResponse] =
    useGetCustomerPaymentsMutation();

  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [page, setPage] = useState(1);
  const [currPage, setCurrPage] = React.useState(1);
  const [list, setList] = useState<PaymentList[]>([]);
  const [fetchData, setFetchData] = useState(true);

  useEffect(() => {
    setPage(1);
    setList([]);
    setFetchData(true);
  }, [workspaceId, dateFilterDates, customerItem]);

  useEffect(() => {
    if (!areNil([customerItem, customerItem?.sellerWorkspaceId])) {
      if (includeInviteId) {
        const payload = {
          sellerWorkspaceId: workspaceId,
          pageNo: page,
          includeSettlement: true,
          inviteIds: customerItem?.inviteId,
          startDate: dateFilterDates.startDate,
          endDate: dateFilterDates.endDate,
        };
        getPaymentDetailsRequest(payload);
      } else {
        const payload = {
          sellerWorkspaceId: workspaceId,
          pageNo: page,
          includeSettlement: true,
          startDate: dateFilterDates.startDate,
          endDate: dateFilterDates.endDate,
        };
        getPaymentDetailsRequest(payload);
      }
    } else {
      const payload = {
        sellerWorkspaceId: workspaceId,
        pageNo: page,
        includeSettlement: true,
        startDate: dateFilterDates.startDate,
        endDate: dateFilterDates.endDate,
      };
      getPaymentDetailsRequest(payload);
    }
  }, [page, dateFilterDates, fetchData]);

  React.useEffect(() => {
    if (
      page === currPage &&
      getPaymentDetailsResponse.isSuccess &&
      getPaymentDetailsResponse.data
    ) {
      setList([...list, ...getPaymentDetailsResponse.data.payments]);
      setCurrPage(page);
    }
  }, [getPaymentDetailsResponse]);

  const onListEnd = () => {
    if (!_.isEmpty(getPaymentDetailsResponse.data)) {
      setPage(page + 1);
    } else {
      setFetchData(false);
    }
  };

  const onEmptyList = () => {
    return (
      <View style={styles.emptyContainer}>
        {getPaymentDetailsResponse.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <Text style={{ color: colors.white.color }}>
            {Strings.NO_PAYMENTS}
          </Text>
        )}
      </View>
    );
  };

  return getPaymentDetailsResponse.isLoading && page === 1 ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <FlatList
      data={list}
      removeClippedSubviews={true}
      initialNumToRender={5}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={onEmptyList}
      onEndReachedThreshold={0.001}
      onEndReached={onListEnd}
      renderItem={({ item }) => (
        <CustomerPaymentItem
          id={item.id}
          key={item.id}
          amount={item?.amountPaid ?? Strings.EMPTY}
          date={item?.paymentDate ?? Strings.EMPTY}
          isLoading={getPaymentDetailsResponse.isLoading}
          navigate={navigate}
          paymentId={`# ${item?.paymentRefCode}` ?? Strings.EMPTY}
          invoiceCount={item?.invoices.length ?? Strings.EMPTY}
          paymentType={item?.paymentType ?? Strings.EMPTY}
          name={item?.customerName}
          paymentMode={item?.paymentMode}
          invoiceId={item?.invoices[0]?.docNumber}
          status={item?.status}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: hp(100),
  },
});

export default CustomerPaymentList;
