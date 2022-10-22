import { colors } from '@zonofi/seller-design-system';
import {
  getCustomerInvoiceItemData,
  Invoice,
  showToast,
  useGetInvoiceDetailsBySellerMutation,
} from '@zonofi/seller-rtk-store';
import { Strings, useAppSelector } from '@zonofi/seller-utilities';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import { ErrorVariants, usePagination } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import CustomerInvoiceItem from '../customer-invoice-item/CustomerInvoiceItem';

/* eslint-disable-next-line */
export interface CustomerInvoiceListProps {
  navigate: (id: string) => void;
}

export const CustomerInvoiceList: React.FC<CustomerInvoiceListProps> = ({
  navigate,
}) => {
  const dispatch = useDispatch();
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const [getInvoiceDetailsRequest, getInvoiceDetailsResponse] =
    useGetInvoiceDetailsBySellerMutation();
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();
  const [list, setList] = useState<Invoice[]>([]);

  useEffect(() => {
    if (customerItem) {
      if (customerItem.inviteId && customerItem.sellerWorkspaceId) {
        const payload = {
          inviteId: customerItem.inviteId,
          sellerWorkspaceId: customerItem.sellerWorkspaceId,
          invoiceStatus: 'UD',
          pageNo: pageNo,
          pageSize: 3,
        };
        getInvoiceDetailsRequest(payload);
      }
    }
  }, [pageNo]);

  const parseData = () => {
    if (getInvoiceDetailsResponse?.data?.invoices) {
      setList([...list, ...getInvoiceDetailsResponse?.data?.invoices]);
    }
  };

  useEffect(() => {
    if (
      getInvoiceDetailsResponse?.isSuccess &&
      getInvoiceDetailsResponse?.data
    ) {
      paginate(
        getInvoiceDetailsResponse,
        getInvoiceDetailsResponse?.data?.invoices,
        parseData
      );
    } else if (
      getInvoiceDetailsResponse?.isError &&
      //@ts-ignore
      getInvoiceDetailsResponse?.error?.data?.message
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: getInvoiceDetailsResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [getInvoiceDetailsResponse]);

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
        <Text style={{ color: colors.white.color }}>{Strings.NO_LEDGERS}</Text>
      </View>
    );
  };

  return config.loading && pageNo === 1 ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <FlatList
      data={list}
      extraData={list}
      removeClippedSubviews={true}
      initialNumToRender={5}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={onEmptyList}
      onEndReachedThreshold={0.001}
      onEndReached={onListEnd}
      renderItem={({ item }) => (
        <CustomerInvoiceItem
          amount={item.invoiceAmount}
          date={item.dueDate}
          invoiceNumber={item.docNumber}
          isLoading={getInvoiceDetailsResponse.isLoading}
          navigate={navigate}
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

export default CustomerInvoiceList;
