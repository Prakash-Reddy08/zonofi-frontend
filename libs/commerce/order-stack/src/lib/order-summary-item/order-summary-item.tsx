import { currencyFormat, Strings } from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';

interface OrderSummaryItemProps {
  text: string;
  value: string;
  color: string;
}

export const OrderSummaryItem: React.FC<OrderSummaryItemProps> = ({
  text,
  value,
  color,
}) => {
  return (
    <View style={styles.mainContainer}>
      <Text style={styles.text}>{text}</Text>
      <Text style={[styles.value, { color: color }]}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: '1%',
    paddingLeft: '2%',
    paddingVertical: '3%',
    backgroundColor: colors.darkGunmetal.color,
    justifyContent: 'space-between',
    borderRadius: 6,
    width: '32%',
  },
  text: {
    color: colors.white.color,
    fontSize: 20,
    ...fontConfig.default.medium,
  },
  value: {
    ...fontConfig.default.bold,
    fontSize: 15,
  },
});

export default OrderSummaryItem;
