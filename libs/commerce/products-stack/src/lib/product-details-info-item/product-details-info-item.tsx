import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
export interface ProductDetailsItemInfoProps {
  title: any;
  value: any;
}
export const ProductDetailsItemInfo: React.FC<ProductDetailsItemInfoProps> = ({
  title,
  value,
}) => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    justifyContent: 'center',
  },
  title: {
    ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.primaryShade,
    letterSpacing: 1,
    paddingBottom: 6,
  },
  value: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
});

export default ProductDetailsItemInfo;
