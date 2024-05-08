import { ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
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
    <View style={[styles.mainContainer, { backgroundColor: theme.table.linearGradient.primary }]}>
      <Text
        style={[
          styles.text,
          {
            color: theme.text.primary,
            fontFamily: 'Fira Sans',
            fontSize: 12,
          },
        ]}
      >
        {text}
      </Text>
      <Text
        style={[styles.value, { color: color }, ]} >
        {value}
      </Text>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '15.78vw',
    height: '5rem',
    minHeight: '3.5rem',
    borderRadius: 6,
    paddingLeft: 15,
    paddingVertical: 15,
  },
  text: {
    // color: colors.white.color,
    fontSize: 20,
    // ...fontConfig.default.medium,
  },
  value: {
    // ...fontConfig.default.bold,
    fontFamily: 'Fira Sans',
    fontSize: 20,
    paddingTop: 3,
    fontWeight: 'bold',
  },
});

export default OrderSummaryItem;
