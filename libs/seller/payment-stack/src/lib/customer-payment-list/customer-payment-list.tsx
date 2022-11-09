import { colors } from '@zonofi/seller-design-system';
import {
  getCustomerInvoiceItemData,
  getDateFilters,
  getWorkspaceId,
  PaymentList,
  SelectedDateFilterType,
  showToast,
  useGetCustomerPaymentsMutation,
} from '@zonofi/seller-rtk-store';
import { Strings, useAppSelector } from '@zonofi/seller-utilities';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import {
  areNil,
  ErrorVariants,
  usePagination,
} from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import CustomerPaymentItem from '../customer-payment-item/customer-payment-item';

/* eslint-disable-next-line */
export interface CustomerPaymentListProps {
  navigate: (id: string) => void;
  includeInviteId?: boolean;
}

export const CustomerPaymentList: React.FC<CustomerPaymentListProps> = ({
  navigate,
  includeInviteId = false,
}) => {
  const dispatch = useDispatch();
  const [getPaymentDetailsRequest, getPaymentDetailsResponse] =
    useGetCustomerPaymentsMutation();
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();
  const [list, setList] = useState<PaymentList[]>([]);
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const dateFilterDates =
    useAppSelector(getDateFilters)[SelectedDateFilterType.PAYMENT];

  useEffect(() => {
    if (!areNil([customerItem, customerItem?.sellerWorkspaceId])) {
      if (includeInviteId) {
        const payload = {
          sellerWorkspaceId: workspaceId,
          pageNo: pageNo,
          // pageSize: 3,
          includeSettlement: true,
          inviteIds: customerItem?.inviteId,
          startDate: dateFilterDates.startDate,
          endDate: dateFilterDates.endDate,
        };
        getPaymentDetailsRequest(payload);
      } else {
        const payload = {
          sellerWorkspaceId: workspaceId,
          status: 'P',
          pageNo: pageNo,
          // pageSize: 3,
          includeSettlement: true,
          startDate: dateFilterDates.startDate,
          endDate: dateFilterDates.endDate,
        };
        getPaymentDetailsRequest(payload);
      }
    } else {
      const payload = {
        sellerWorkspaceId: workspaceId,
        status: 'P',
        pageNo: pageNo,
        // pageSize: 3,
        includeSettlement: true,
        startDate: dateFilterDates.startDate,
        endDate: dateFilterDates.endDate,
      };
      getPaymentDetailsRequest(payload);
    }
  }, [pageNo, dateFilterDates]);

  const parseData = () => {
    if (getPaymentDetailsResponse?.data?.payments) {
      setList([...list, ...getPaymentDetailsResponse?.data?.payments]);
    }
  };

  useEffect(() => {
    if (
      getPaymentDetailsResponse?.isSuccess &&
      getPaymentDetailsResponse?.data
    ) {
      paginate(
        getPaymentDetailsResponse,
        getPaymentDetailsResponse?.data?.payments,
        parseData
      );
    } else if (
      getPaymentDetailsResponse?.isError &&
      //@ts-ignore
      getPaymentDetailsResponse?.error?.data?.message
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: getPaymentDetailsResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [getPaymentDetailsResponse]);

  console.error('response ', getPaymentDetailsResponse);
  console.error('list ', list);

  const onListEnd = () => {
    if (!config.noMoreData) {
      nextPage();
    } else {
      stopPagination();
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

  return getPaymentDetailsResponse.isLoading && pageNo === 1 ? (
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
