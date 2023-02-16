import { LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { View, FlatList } from 'react-native';
import CustomerListItem from '../customer-list-item/customer-list-item';

/* eslint-disable-next-line */
export interface CfaCustomerListProps {
  data: { name: string; id: string }[];
  isLoading: boolean;
}

export const CfaCustomerList: React.FC<CfaCustomerListProps> = ({
  data,
  isLoading,
}) => {
  return (
    <View style={{ paddingVertical: '1%' }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <FlatList
          data={data}
          renderItem={({ item }) => (
            <CustomerListItem name={item?.name ?? ''} id={item?.id ?? ''} />
          )}
        />
      )}
    </View>
  );
};

export default CfaCustomerList;
