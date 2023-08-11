import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';

interface LedgerEntryProps {
  entry: string;
  amount: string;
  credit?: boolean;
}
export const LedgerEntry: React.FC<LedgerEntryProps> = ({
  amount,
  credit = false,
  entry,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pT5]}>
      <Text
        style={[
          globalStyles.poppinRegular16,

          { color: colors['lightTheme'].grey },
        ]}
      >
        {entry}
      </Text>
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          {
            color: credit
              ? colors['lightTheme'].cashyGreen
              : colors['lightTheme'].textPrimary,
          },
        ]}
      >
        {`${credit ? '-' : ''}${amount}`}
        <Text style={[globalStyles.poppinSemiBold10]}>.00</Text>
      </Text>
    </View>
  );
};
