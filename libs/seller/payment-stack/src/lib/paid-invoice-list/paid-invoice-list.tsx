import { colors } from '@zonofi/seller-design-system';
import {
  getCustomerInvoiceItemData,
  getPaymentRequestId,
  getWorkspaceId,
  Payment,
  PaymentInvoiceMap,
  showToast,
  useGetCustomerPaymentsMutation,
  useLazyGetIndividualPaymentsQuery,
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
import { PaidInvoiceItem } from '../paid-invoice-item/paid-invoice-item';

/* eslint-disable-next-line */
export interface PaidInvoiceListProps {
  paymentId: string;
}

export const PaidInvoiceList: React.FC<PaidInvoiceListProps> = ({
  paymentId,
}) => {
  const dispatch = useDispatch();
  const [getPaymentDetailsRequest, getPaymentDetailsResponse] =
    useLazyGetIndividualPaymentsQuery();
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    const payload = {
      paymentId: paymentId,
      includeSettlement: true,
    };
    getPaymentDetailsRequest(payload);
  }, []);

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

  return getPaymentDetailsResponse.isLoading ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <FlatList
      data={getPaymentDetailsResponse?.data?.paymentInvoiceMap}
      removeClippedSubviews={true}
      // initialNumToRender={5}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={onEmptyList}
      onEndReachedThreshold={0.001}
      renderItem={({ item }) => (
        <PaidInvoiceItem
          key={item.id}
          amount={item?.invoice?.invoiceAmount ?? Strings.EMPTY}
          date={item?.invoice?.invoiceDate ?? Strings.EMPTY}
          // isLoading={getPaymentDetailsResponse?.isLoading}
          isLoading={false}
          invoiceNumber={item?.invoice?.docNumber}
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

export default PaidInvoiceList;
