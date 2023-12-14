import React from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';

/* eslint-disable-next-line */
export interface OrderSummaryCardProps {
  headerText: string;
  amount: string;
  subText: string;
  subTextColor?: string;
  amountColor?: string;
}

export const OrderSummaryCard: React.FC<OrderSummaryCardProps> = ({
  headerText,
  subText,
  subTextColor = colors['lightTheme'].magentaViolet,
  amount,
  amountColor = colors['lightTheme'].black,
}) => {
  return (
    <View
      style={[
        globalStyles.flexColJcSpaceBetn,
        globalStyles.shadowLight,
        globalStyles.gap12,
        globalStyles.borderRd8,
        globalStyles.pV16,
        globalStyles.pH20,
        globalStyles.mL10,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <Text
        style={[
          globalStyles.poppinMedium14,
          globalStyles.lineHeight18,
          { color: colors['lightTheme'].grey87Opacity },
        ]}
      >
        {headerText}
      </Text>

      <View>
        <Text
          style={[
            globalStyles.poppinBold20,
            globalStyles.pB2,
            {
              color: amountColor,
            },
          ]}
        >
          {amount}
        </Text>
        <Text
          style={[
            globalStyles.poppinMedium12,
            {
              color: subTextColor,
            },
          ]}
        >
          {subText}
        </Text>
      </View>
    </View>
  );
};
