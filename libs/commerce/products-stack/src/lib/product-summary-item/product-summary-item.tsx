/* eslint-disable-next-line */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';
import _ from 'lodash';

export interface ProductSummaryItemProps {
  text: string;
  value: string;
  color: string;
}

export const ProductSummaryItem: React.FC<ProductSummaryItemProps> = ({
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
    marginTop: '3%',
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
export default ProductSummaryItem;
