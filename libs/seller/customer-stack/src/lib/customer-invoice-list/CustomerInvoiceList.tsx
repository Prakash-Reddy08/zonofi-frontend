import { colors } from '@zonofi/seller-design-system';
import {
  getCustomerInvoiceItemData,
  Invoice,
  showToast,
  updateAmountToPay,
  updateSelectedInvoiceItems,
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
  onCustomerInvoiceItemPress?: () => void;
  navigateToRecordManually: () => void;
}

export const CustomerInvoiceList: React.FC<CustomerInvoiceListProps> = ({
  navigate,
  onCustomerInvoiceItemPress,
  navigateToRecordManually,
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
          // pageSize: 3,
        };
        getInvoiceDetailsRequest(payload);
      }
    }
  }, [pageNo]);

  const parseData = () => {
    if (getInvoiceDetailsResponse?.data?.invoices) {
      setList([...list, ...(getInvoiceDetailsResponse?.data?.invoices ?? [])]);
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

  const onEmptyList = () => {
    return (
      <View style={styles.emptyContainer}>
        {getInvoiceDetailsResponse.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <Text style={{ color: colors.white.color }}>
            {Strings.NO_INVOICES}
          </Text>
        )}
      </View>
    );
  };

  const onPress = (item: Invoice) => {
    if (!_.isUndefined(onCustomerInvoiceItemPress)) {
      onCustomerInvoiceItemPress();
      dispatch(updateSelectedInvoiceItems([item]));
      dispatch(updateAmountToPay(item.invoiceAmount));
    }
  };

  const onRecordManually = (item: Invoice) => {
    dispatch(updateSelectedInvoiceItems([item]));
    dispatch(updateAmountToPay(item.invoiceAmount - item.paidAmount));
    navigateToRecordManually();
  };

  return config.loading && pageNo === 1 ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <FlatList
      data={list}
      nestedScrollEnabled={true}
      scrollEnabled={true}
      extraData={list}
      removeClippedSubviews={true}
      initialNumToRender={5}
      ListFooterComponent={() =>
        config.paginatedLoading ? <LoadingSpinner size={'small'} /> : null
      }
      keyExtractor={(item) => item.id}
      ListEmptyComponent={onEmptyList}
      onEndReachedThreshold={0.001}
      onEndReached={() => {
        if (!config.noMoreData) {
          nextPage();
        } else {
          stopPagination();
        }
      }}
      renderItem={({ item }) => (
        <CustomerInvoiceItem
          amount={item.invoiceAmount}
          date={item.dueDate}
          invoiceNumber={item.docNumber}
          navigate={navigate}
          onPress={() => {
            onPress(item);
          }}
          onRecordManually={() => onRecordManually(item)}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: hp(10),
  },
});

export default CustomerInvoiceList;
