import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../../constants';
import { colors, globalStyles } from '../../../styles';
import { Text } from 'react-native';
import { View } from 'react-native';

export const EmptyChartView = () => {
  return (
    <View
      style={[
        // globalStyles.flex1,
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.pV24,
        {
          height: ACTUAL_HEIGHT * 0.35,
          width: ACTUAL_WIDTH * 0.84,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          { color: colors['lightTheme'].textPrimaryGrey },
        ]}
      >
        {Strings.NO_DATA_FOUND}
      </Text>
    </View>
  );
};
