import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { Text } from '../common';

interface Props {
  onPress: () => void;
}

export const MissedCheckinButton: React.FC<Props> = ({ onPress }) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        globalStyles.pV8,
        {
          backgroundColor: colors['lightTheme'].apricot,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          { color: colors['lightTheme'].button.primary },
        ]}
      >
        {Strings.DONOT_MISS_CHECKIN}
      </Text>
      <TouchableOpacity
        onPress={onPress}
        style={[
          globalStyles.borderRd16,
          {
            borderWidth: 1,
            borderColor: colors['lightTheme'].button.primary,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.pH12,
            globalStyles.pV6,
            { color: colors['lightTheme'].button.primary },
          ]}
        >
          {Strings.CHECKIN_NOW}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
