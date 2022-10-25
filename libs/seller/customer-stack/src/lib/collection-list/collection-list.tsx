import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  getWorkspaceId,
  updateCustomerInvoiceItemData,
  useLazyGetCustomerInvoicesQuery,
} from '@zonofi/seller-rtk-store';
import {
  CollectionListVariants,
  Strings,
  useAppSelector,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import React, { useState } from 'react';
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
  const [fetch, response] = useLazyGetCustomerInvoicesQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    if (!_.isNull(workspaceId)) {
      fetch({
        sellerWorkspaceId: workspaceId,
        includeDueInvoice: true,
        includeInvoiceDetails: true,
        includeLastPayment: true,
        status: variant,
      });
    }
  }, [variant]);

  return !response?.isFetching ? (
    <FlatList
      data={response?.data?.customers ?? []}
      keyExtractor={(item) => item.inviteId}
      ListEmptyComponent={() => (
        <Text style={styles.regularText}>{Strings.NO_OUTSTANDING_DATA}</Text>
      )}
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
  ) : (
    <LoadingSpinner size={'large'} />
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
