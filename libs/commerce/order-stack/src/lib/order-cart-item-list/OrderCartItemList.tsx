import React from 'react';
import { OrderLine } from '@zonofi/seller-rtk-store';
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
      ItemSeparatorComponent={() => <Divider style={styles.divider} />}
      renderItem={({ item }) => <OrderCartItem item={item} />}
    />
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: { backgroundColor: colors.darkGunmetal.color },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: '2%',
  },
});
