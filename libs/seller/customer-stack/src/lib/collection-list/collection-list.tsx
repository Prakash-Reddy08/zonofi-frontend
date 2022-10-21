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
    console.error(variant, 'variant')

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



  const MOCK_DATA = [
    {
      customerCode: '#6667888',
      customerName: 'Laxmi Balaji Traders',
      amount: 37567,
      date: moment().toString(),
      numberOfInvoices: 12,
      overdue: true,
    },
    {
      customerCode: '#6667887',
      customerName: 'Mahesh Traders',
      amount: 34567,
      date: moment().toString(),
      numberOfInvoices: 25,
      overdue: false,
    },
    {
      customerCode: '#6667886',
      customerName: 'Sri Laxmi Balaji Company',
      amount: 34567,
      date: moment().toString(),
      numberOfInvoices: 25,
      overdue: true,
    },
    {
      customerCode: '#6667885',
      customerName: 'Sri Laxmi Balaji Company',
    },
  ];

  const getData = (type: string) => {
    switch (type) {
      case CollectionListVariants.OUTSTANDING:
        return MOCK_DATA.filter((x) => !_.isUndefined(x.amount));
      case CollectionListVariants.OVERDUE:
        return MOCK_DATA.filter((x) => x.overdue);
      default:
        return MOCK_DATA;
    }
  };

  const data = getData(variant);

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
