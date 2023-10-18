import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { getFormattedAmount } from '../helpers';

interface HeaderWithInfoProps {
  amount: number | string;
  firstSub: string;
  secondSub: string;
  stock?: boolean;
  amountColor?: string;
}

export const HeaderWithInfo: React.FC<HeaderWithInfoProps> = ({
  amount,
  firstSub,
  secondSub,
  amountColor,
  stock = false,
}) => {
  const amountText = getFormattedAmount(amount).split('.');
  return (
    <View style={[globalStyles.flexColumn]}>
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          globalStyles.mT2,
          {
            color: stock
              ? colors['lightTheme'].cashyGreen
              : amountColor
              ? amountColor
              : colors['lightTheme'].textPrimary,
          },
        ]}
      >
        {stock ? amount : amountText[0]}
        {!stock && (
          <Text style={[globalStyles.poppinSemiBold12]}>
            {amountText[1] ? `.${amountText[1]}` : Strings.DECIMAL}
          </Text>
        )}
      </Text>
      <Text
        style={[
          globalStyles.poppinMedium10,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {firstSub}
      </Text>
      <Text
        style={[
          globalStyles.poppinMedium8,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {secondSub}
      </Text>
    </View>
  );
};
