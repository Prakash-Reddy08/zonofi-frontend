import React from 'react';
import { View, TextStyle, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';

/* eslint-disable-next-line */
export interface OrderSummaryCardProps {
  headerText: string;
  amount: string;
  subText: string;
  subTextColor?: string;
  amountColor?: string;
  isShadow?: boolean;
  containerStyle?: ViewStyle[];
  headerTextStyle?: TextStyle[];
}

export const OrderSummaryCard: React.FC<OrderSummaryCardProps> = ({
  headerText,
  subText,
  subTextColor = colors['lightTheme'].magentaViolet,
  amount,
  amountColor = colors['lightTheme'].black,
  isShadow = true,
  containerStyle = [],
  headerTextStyle = [],
}) => {
  return (
    <View
      style={[
        globalStyles.flexColJcSpaceBetn,
        globalStyles.gap12,
        globalStyles.borderRd8,
        globalStyles.pV16,
        globalStyles.pH20,
        globalStyles.mL10,
        { backgroundColor: colors['lightTheme'].white },
        containerStyle,
        isShadow && globalStyles.shadowGrey90Effect,
        {
          shadowOffset: {
            height: 3,
            width: 0,
          },
          elevation: 2,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          globalStyles.lineHeight18,
          { color: colors['lightTheme'].grey87Opacity },
          headerTextStyle,
        ]}
      >
        {headerText}
      </Text>

      <View>
        <Text
          style={[
            globalStyles.ttHovesBold20,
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
            globalStyles.ttHovesMedium12,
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
