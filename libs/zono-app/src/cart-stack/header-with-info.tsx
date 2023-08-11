import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';

interface HeaderWithInfoProps {
  amount: number;
  firstSub: string;
  secondSub: string;
  stock?: boolean;
}

export const HeaderWithInfo: React.FC<HeaderWithInfoProps> = ({
  amount,
  firstSub,
  secondSub,
  stock = false,
}) => {
  return (
    <View style={[globalStyles.flexColumn]}>
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          globalStyles.mT2,
          {
            color: stock
              ? colors['lightTheme'].cashyGreen
              : colors['lightTheme'].textPrimary,
          },
        ]}
      >
        {Strings.RUPEE_X.replace('X', amount.toString())}
        {!stock && (
          <Text style={[globalStyles.poppinSemiBold12]}>{Strings.DECIMAL}</Text>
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
          globalStyles.mT2,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {secondSub}
      </Text>
    </View>
  );
};
