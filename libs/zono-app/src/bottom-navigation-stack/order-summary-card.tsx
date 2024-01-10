import React from 'react';
import { View, Text, TextStyle, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';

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
        isShadow && {
          shadowColor: colors['lightTheme'].grey25Opacity,
          shadowOffset: {
            width: 2,
            height: 3,
          },
          shadowOpacity: 0.4,
          shadowRadius: 15,
          elevation: 1,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.poppinMedium14,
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
