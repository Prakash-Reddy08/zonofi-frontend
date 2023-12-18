import { StyleProp, Text, TextStyle, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { ShimmerText } from '../common';
import React from 'react';

interface LedgerEntryProps {
  entry: string;
  entryFontStyle?: StyleProp<TextStyle>;
  amount: string;
  amountStyle?: StyleProp<TextStyle>;
  credit?: boolean;
  equal?: boolean;
  isLoading?: boolean;
}
export const LedgerEntry: React.FC<LedgerEntryProps> = ({
  amount,
  entryFontStyle = [
    globalStyles.poppinRegular16,
    { color: colors['lightTheme'].grey },
  ],
  amountStyle = [globalStyles.poppinSemiBold16],
  credit = false,
  entry,
  equal = false,
  isLoading = false,
}) => {
  const amt = amount.split('.');

  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pT5]}>
      <Text style={[entryFontStyle]}>{entry}</Text>
      <ShimmerText visible={!isLoading}>
        <Text
          style={[
            amountStyle,
            {
              color: credit
                ? colors['lightTheme'].cashyGreen
                : colors['lightTheme'].textPrimary,
            },
          ]}
        >
          {`${credit ? '- ' : equal ? '=' : ''} ${amt[0]}`}
          <Text style={[globalStyles.poppinSemiBold10]}>
            {amt[1] ? `.${amt[1]}` : Strings.DECIMAL}
          </Text>
        </Text>
      </ShimmerText>
    </View>
  );
};
