import { currencyFormat, Strings } from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';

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
  iconStyle: {
    color: colors.manatee.color,
    fontSize: 16,
    alignItems: 'center',
    marginTop: 2,
  },
  mainContainer: {
    paddingHorizontal: '1%',
    paddingLeft: '2%',
    paddingVertical: '3%',
    backgroundColor: colors.darkGunmetal.color,
    justifyContent: 'space-between',
    borderRadius: 6,
    width: '32%',
    // height: '50%',
  },
  container: {
    paddingLeft: '2%',
    paddingRight: '4%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: '0.5%',
    zIndex: -1,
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
