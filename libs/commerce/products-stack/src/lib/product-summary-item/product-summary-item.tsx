/* eslint-disable-next-line */
import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';

export interface ProductSummaryItemProps {
  text: string;
  value: number;
  color: string;
}

export const ProductSummaryItem: React.FC<ProductSummaryItemProps> = ({
  text,
  value,
  color,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.table.card }]}>
      <Text
        style={[
          styles.text,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.medium.fontFamily,
          },
        ]}
      >
        {text}
      </Text>
      <Text
        style={[
          styles.value,
          {
            color: color,
            fontFamily: theme.fontConfig.bold.fontFamily,
          },
        ]}
      >
        {value}
      </Text>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  mainContainer: {
    marginTop: '3%',
    paddingHorizontal: '1%',
    paddingLeft: '2%',
    paddingVertical: '3%',
    // backgroundColor: colors.darkGunmetal.color,
    justifyContent: 'space-between',
    borderRadius: 6,
    width: '32%',
  },
  text: {
    // color: colors.white.color,
    fontSize: 20,
    // ...fontConfig.default.medium,
  },
  value: {
    // ...fontConfig.default.bold,
    fontSize: 15,
  },
});
export default ProductSummaryItem;
