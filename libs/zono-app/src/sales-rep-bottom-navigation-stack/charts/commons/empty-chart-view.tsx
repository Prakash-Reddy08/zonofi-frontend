import { Strings } from '../../../constants';
import { colors, globalStyles } from '../../../styles';
import { Text } from 'react-native';
import { View } from 'react-native';

export const EmptyChartView = () => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcCenter,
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
