import React from 'react';
import { FlatList, View } from 'react-native';
import CustomerListItem from '../customer-list-item/customer-list-item';

/* eslint-disable-next-line */
export interface CfaCustomerListProps {}

export const CfaCustomerList: React.FC<CfaCustomerListProps> = () => {
  return (
    <View style={{ paddingVertical: '1%', paddingHorizontal: '2%' }}>
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
      <CustomerListItem />
    </View>
  );
};

export default CfaCustomerList;
