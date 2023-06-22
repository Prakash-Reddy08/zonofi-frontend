import { OrderData } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import './styles.css';

/* eslint-disable-next-line */
export interface OrdersListProps {
  columns: any;
  data: OrderData[];
}

export const OrdersList: React.FC<OrdersListProps> = ({ data, columns }) => {
  return (
    <View
      style={[
        styles.mainTable,
        {
          height: '75vh',
        },
      ]}
    >
      <AllInclusiveTable columns={columns} data={data ?? []} />
    </View>
  );
};

const styles = StyleSheet.create({
  mainTable: {
    overflow: 'scroll',
    width: '100%',
  },
});

export default OrdersList;
