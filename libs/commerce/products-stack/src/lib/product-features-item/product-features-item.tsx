/* eslint-disable-next-line */
import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export interface ProductFeaturesItemProps {
  domain: any;
  domainValue: any;
}

export const ProductFeaturesItem: React.FC<ProductFeaturesItemProps> = ({
  domain,
  domainValue,
}) => {
  return (
    <View style={styles.header}>
      <Text style={styles.domain}>{domain}</Text>
      <Text style={styles.domainValue}>{domainValue}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '1%',
    paddingHorizontal: '1%',
  },
  domain: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
  },
  domainValue: {
    ...fontConfig.default.bold,
    fontSize: 14,
    color: colors.white.color,
  },
});

export default ProductFeaturesItem;
