import { OrderData } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import './styles.css';

/* eslint-disable-next-line */
export interface OrdersListProps {
  columns: any;
  calculatedWidth: string;
  data: OrderData[];
}

export const OrdersList: React.FC<OrdersListProps> = ({
  data,
  columns,
  calculatedWidth,
}) => {
  return (
    <View
      style={[
        styles.mainTable,
        {
          height: '75vh',
        },
      ]}
    >
      <AllInclusiveTable
        className="flex-table-2"
        columns={columns}
        data={data ?? []}
      />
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
