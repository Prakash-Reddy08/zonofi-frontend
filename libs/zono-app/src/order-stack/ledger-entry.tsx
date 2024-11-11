import { StyleProp, TextStyle, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { Text } from '../common';

interface LedgerEntryProps {
  entry: string;
  entryFontStyle?: StyleProp<TextStyle>;
  amount: string;
  amountStyle?: StyleProp<TextStyle>;
  credit?: boolean;
  equal?: boolean;
}
export const LedgerEntry: React.FC<LedgerEntryProps> = ({
  amount,
  entryFontStyle = [
    globalStyles.ttHovesRegular16,
    { color: colors['lightTheme'].grey },
  ],
  amountStyle = [globalStyles.ttHovesDemiBold16],
  credit = false,
  entry,
  equal = false,
}) => {
  const amt = amount.split('.');
  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pT5]}>
      <Text style={[entryFontStyle]}>{entry}</Text>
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
        <Text style={[globalStyles.ttHovesDemiBold10]}>
          {amt[1] ? `.${amt[1]}` : Strings.DECIMAL}
        </Text>
      </Text>
    </View>
  );
};
