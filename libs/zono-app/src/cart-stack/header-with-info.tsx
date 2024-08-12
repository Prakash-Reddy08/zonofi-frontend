import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { getFormattedAmount } from '@zonofi/common';
import { Text } from '../common';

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
  amountColor = colors['lightTheme'].primaryTextBlack,
  stock = false,
}) => {
  const amountText = getFormattedAmount(Number(amount)).split('.');
  return (
    <View style={[globalStyles.flexColumn]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold16,
          globalStyles.mT2,
          {
            color: stock ? colors['lightTheme'].cashyGreen : amountColor,
          },
        ]}
      >
        {stock ? amount : amountText[0]}
        {!stock && (
          <Text style={[globalStyles.ttHovesDemiBold12]}>
            {amountText[1] ? `.${amountText[1]}` : Strings.DECIMAL}
          </Text>
        )}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {firstSub}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].textSecondaryGRey },
        ]}
      >
        {secondSub}
      </Text>
    </View>
  );
};
