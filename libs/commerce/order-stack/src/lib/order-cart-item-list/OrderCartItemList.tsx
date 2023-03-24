import React from 'react';
import { ActiveOrderResponse, OrderLine } from '@zonofi/seller-rtk-store';
import { colors } from '@zonofi/shared';

import { FlatList, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import { OrderCartItem } from '../order-cart-item/OrderCartItem';

/* eslint-disable-next-line */
export interface OrderCartItemListProps {
  orderLine: OrderLine[];
}


export const OrderCartItemList: React.FC<OrderCartItemListProps> = ({
  orderLine,
}) => {
  return (
    <FlatList
      data={orderLine}
      style={styles.container}
      ItemSeparatorComponent={({ }) => <Divider style={styles.divider} />}
      renderItem={({ index, item, separators }) => (
        <OrderCartItem item={item} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: colors.darkGunmetal.color },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: '2%',
  },
});
