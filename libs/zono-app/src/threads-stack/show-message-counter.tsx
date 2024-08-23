import { View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';

interface MessageCounterProps {
  number: number;
  containerStyle?: ViewStyle;
}

export const MessageCounter: React.FC<MessageCounterProps> = ({
  number,
  containerStyle,
}) => {
  const isGreaterThan99 = number > 99;
  const displayNumber = isGreaterThan99 ? '99+' : number.toString();

  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.borderRd100,
        isGreaterThan99 ? globalStyles.WH23 : globalStyles.WH21,
        {
          backgroundColor: colors['lightTheme'].cherryRed,
        },
        containerStyle,
      ]}
    >
      <Text
        style={[
          isGreaterThan99
            ? globalStyles.ttHovesDemiBold10
            : globalStyles.ttHovesDemiBold12,
          {
            color: colors['lightTheme'].white,
          },
        ]}
      >
        {displayNumber}
      </Text>
    </View>
  );
};
