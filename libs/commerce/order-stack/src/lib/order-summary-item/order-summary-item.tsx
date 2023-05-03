import { currencyFormat, Strings, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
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

const styles = StyleSheet.create({
  mainContainer: {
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

export default OrderSummaryItem;
