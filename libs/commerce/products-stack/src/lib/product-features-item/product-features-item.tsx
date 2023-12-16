/* eslint-disable-next-line */
import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { ThemeConsumer } from 'react-bootstrap/esm/ThemeProvider';
import { View, Text, StyleSheet } from 'react-native';
export interface ProductFeaturesItemProps {
  domain: any;
  domainValue: any;
}

export const ProductFeaturesItem: React.FC<ProductFeaturesItemProps> = ({
  domain,
  domainValue,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.header}>
      <Text style={[styles.domain, { color: theme.text.primary }]}>
        {domain}
      </Text>
      <Text style={[styles.domainValue, { color: theme.text.primary }]}>
        {domainValue}
      </Text>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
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
    // color: colors.white.color,
  },
  domainValue: {
    ...fontConfig.default.bold,
    fontSize: 14,
    // color: colors.white.color,
  },
});

export default ProductFeaturesItem;
