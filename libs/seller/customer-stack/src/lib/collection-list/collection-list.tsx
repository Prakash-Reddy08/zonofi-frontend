import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  Customer,
  CustomerInvoicesRequest,
  getCustomerFilterList,
  getFilterText,
  getWorkspaceId,
  updateCustomerInvoiceItemData,
  useGetCustomerInvoicesMutation,
} from '@zonofi/seller-rtk-store';
import {
  CollectionListVariants,
  Strings,
  useAppSelector,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import CollectionItem from '../collection-item/collection-item';
import { LoadingSpinner } from '@zonofi/shared';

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
  const [fetch, response] = useGetCustomerInvoicesMutation();

  const filterText = useAppSelector(getFilterText);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [list, setList] = useState<Customer[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [fetchData, setFetchData] = useState(true);
  const appliedFilter = useAppSelector(getCustomerFilterList);

  useEffect(() => {
    setPageNo(1);
    setList([]);
    setFetchData(true);
  }, [workspaceId, filterText, appliedFilter]);

  React.useEffect(() => {
    if (!_.isNull(workspaceId) && fetchData) {
      if (filterText?.length > 2) {
        fetch({
          sellerWorkspaceId: workspaceId,
          includeDueInvoice: true,
          includeInvoiceDetails: true,
          includeLastPayment: true,
          searchKey: filterText,
          includeOverDue: variant === CollectionListVariants.OVERDUE,
        });
        setFetchData(false);
      } else {
        let payload: any = {
          sellerWorkspaceId: workspaceId,
          includeDueInvoice: true,
          includeInvoiceDetails: true,
          includeLastPayment: true,
          status: variant,
          includeOverDue: variant === CollectionListVariants.OVERDUE,
        };
        if (appliedFilter?.customerCode?.length ?? 0 > 0) {
          payload = {
            customerCode: appliedFilter?.customerCode ?? '',
            ...payload,
          };
        }
        if (appliedFilter?.customerName?.length ?? 0 > 0) {
          payload = {
            inviteIds: appliedFilter?.customerName[0],
            ...payload,
          };
        }
        if (appliedFilter?.routeName?.length ?? 0 > 0) {
          payload = {
            customerGroupIds: appliedFilter?.routeName[0],
            ...payload,
          };
        }
        if (appliedFilter?.outstandingAmount?.value?.length ?? 0 > 0) {
          payload = {
            outstandingAmount: appliedFilter.outstandingAmount?.value,
            ...payload,
          };
        }
        if (appliedFilter?.outstandingAmount?.key?.length ?? 0 > 0) {
          payload = {
            outstandingAmountOperation: appliedFilter.outstandingAmount?.key,
            ...payload,
          };
        }
        if (
          !(
            payload?.inviteIds ||
            payload?.customerGroupIds ||
            payload?.outstandingAmount
          )
        ) {
          payload = {
            pageNo: pageNo,
            pageSize: 10,
            ...payload,
          };
        }
        fetch(payload);
      }
    }
  }, [variant, filterText, pageNo, workspaceId, appliedFilter]);

  useEffect(() => {
    if (response.isSuccess && response.data?.customers) {
      setList([...list, ...response?.data?.customers]);
    }
  }, [response]);

  const onListEnd = () => {
    if (!_.isEmpty(response?.data)) {
      setPageNo(pageNo + 1);
    } else {
      setFetchData(false);
    }
  };

  return response?.isLoading && pageNo === 1 ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <FlatList
      data={list}
      keyExtractor={(item) => item.inviteId}
      ListEmptyComponent={() => (
        <Text style={styles.regularText}>{Strings.NO_OUTSTANDING_DATA}</Text>
      )}
      onEndReachedThreshold={0.001}
      removeClippedSubviews={false}
      onEndReached={onListEnd}
      renderItem={({ item }) => (
        <CollectionItem
          key={item.inviteId}
          amount={
            variant === CollectionListVariants.OVERDUE
              ? item?.overdueAmount
              : item.outStandingBalance
          }
          dueDate={item?.dueInvoice?.dueDate}
          lastPaymentDate={item?.lastPayment?.paymentDate}
          numberOfInvoices={item.totalInvoices}
          customerCode={item.customerCode}
          customerName={item.companyName}
          mobileNo={item.phone.slice(3)}
          overdue={item.overdueAmount > 0}
          inviteId={item?.inviteId}
          variant={variant}
          onPress={() => {
            dispatch(updateCustomerInvoiceItemData(item));
            onPress();
          }}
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
