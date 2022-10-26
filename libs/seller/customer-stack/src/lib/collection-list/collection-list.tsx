import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  Customer,
  getWorkspaceId,
  showToast,
  updateCustomerInvoiceItemData,
  useLazyGetCustomerInvoicesQuery,
} from '@zonofi/seller-rtk-store';
import {
  CollectionListVariants,
  Strings,
  useAppSelector,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import React, { useState } from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import CollectionItem from '../collection-item/collection-item';
import { LoadingSpinner } from '@zonofi/shared';
import { ErrorVariants, usePagination } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface CollectionListProps {
  variant: CollectionListVariants;
  onPress: () => void;
}

export const CollectionList: React.FC<CollectionListProps> = ({
  variant,
  onPress,
}) => {
  const dispatch = useDispatch();
  const [fetch, response] = useLazyGetCustomerInvoicesQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();
  const [list, setList] = useState<Customer[]>([]);

  React.useEffect(() => {
    if (!_.isNull(workspaceId)) {
      fetch({
        sellerWorkspaceId: workspaceId,
        includeDueInvoice: true,
        includeInvoiceDetails: true,
        includeLastPayment: true,
        status: variant,
        pageNo: pageNo,
        pageSize: 5,
      });
    }
  }, [variant]);

  const parseData = () => {
    if (response?.data?.customers) {
      setList([...list, ...response?.data?.customers]);
    }
  };

  React.useEffect(() => {
    if (response?.isSuccess && response?.data) {
      paginate(response, response?.data?.customers, parseData);
    } else if (
      response?.isError &&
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
  }, [response]);

  const onListEnd = () => {
    if (!config.noMoreData) {
      nextPage();
    } else {
      stopPagination();
    }
  };

  const onPageLoading = () => {
    if (config.paginatedLoading) {
      return <LoadingSpinner size={'small'} />;
    } else {
      return null;
    }
  };

  return config.loading && pageNo === 1 ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <FlatList
      data={list}
      extraData={list}
      keyExtractor={(item) => item.inviteId}
      ListEmptyComponent={() => (
        <Text style={styles.regularText}>{Strings.NO_OUTSTANDING_DATA}</Text>
      )}
      onEndReachedThreshold={0.005}
      onEndReached={onListEnd}
      ListFooterComponent={onPageLoading}
      renderItem={({ item }) => (
        <CollectionItem
          amount={item.invoiceAmount}
          date={item?.dueInvoice?.dueDate}
          numberOfInvoices={item.totalInvoices}
          customerCode={`#${item.customerCode}`}
          customerName={item.companyName}
          overdue={item.overdueAmount > 0}
          showOverdue={variant !== CollectionListVariants.OVERDUE}
          inviteId={item?.inviteId}
          onPress={() => {
            dispatch(updateCustomerInvoiceItemData(item));
            onPress();
          }}
          isLoading={response.isLoading}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
});

export default CollectionList;
