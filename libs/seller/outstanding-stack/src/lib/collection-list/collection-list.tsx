import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/seller-utilities';
import moment from 'moment';
import React from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import CollectionItem from '../collection-item/collection-item';

/* eslint-disable-next-line */
export interface CollectionListProps {}

export const CollectionList: React.FC<CollectionListProps> = () => {
  const MOCK_DATA = [
    {
      customerCode: '#6667888',
      customerName: 'Laxmi Balaji Traders',
      amount: 37567,
      date: moment().toString(),
      numberOfInvoices: 12,
    },
    {
      customerCode: '#6667887',
      customerName: 'Mahesh Traders',
      amount: 34567,
      date: moment().toString(),
      numberOfInvoices: 25,
    },
  ];

  return (
    <FlatList
      data={MOCK_DATA}
      keyExtractor={(item) => item.customerCode}
      ListEmptyComponent={() => (
        <Text style={styles.regularText}>{Strings.NO_OUTSTANDING_DATA}</Text>
      )}
      renderItem={({ item }) => (
        <CollectionItem
          amount={item.amount}
          date={item.date}
          numberOfInvoices={item.numberOfInvoices}
          customerCode={item.customerCode}
          customerName={item.customerName}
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
