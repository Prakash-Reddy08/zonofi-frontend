import { colors, fontConfig } from '@zonofi/seller-design-system';
import { getWorkspaceId, useLazyGetCustomerInvoicesQuery } from '@zonofi/seller-rtk-store';
import { CollectionListVariants, Strings, useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import React, { useState } from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import CollectionItem from '../collection-item/collection-item';

/* eslint-disable-next-line */
export interface CollectionListProps {
  variant: CollectionListVariants;
}

export const CollectionList: React.FC<CollectionListProps> = ({ variant }) => {

  const [fetch, response] = useLazyGetCustomerInvoicesQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {

    if(!_.isNull(workspaceId)){
      fetch({
        sellerWorkspaceId: workspaceId,
        includeDueInvoice: true,
        includeInvoiceDetails: true,
        includeLastPayment: true,
        status: variant
      });
    }
  }, [variant]);

  return (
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
          customerCode={variant}
          customerName={item.companyName}
          overdue={item.overdueAmount > 0}
          showOverdue={variant !== CollectionListVariants.OVERDUE}
          inviteId={item?.inviteId}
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
