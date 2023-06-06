import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface OrderSummaryProps {
  height?: number;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ height }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradientCard
      cardStyle={{
        // flex: 1,
        borderRadius: 4,
        margin: 10,
        height: height ? height : 196,
        justifyContent: 'space-between',
        padding: 10,
      }}
    >
      <View></View>
      <View
        style={{
          borderWidth: 1,
          borderColor: theme.table.highlight,
          backgroundColor: theme.table.highlight,
          marginHorizontal: 10,
        }}
      ></View>
      <View></View>
    </LinearGradientCard>
  );
};

export default OrderSummary;
