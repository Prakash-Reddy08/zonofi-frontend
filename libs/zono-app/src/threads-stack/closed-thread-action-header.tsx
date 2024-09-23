import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';

interface Props {
  onPress: () => void;
  count: number;
}

export const ClosedThreadActionHeader: React.FC<Props> = ({
  onPress,
  count,
}) => {
  return (
    <TouchableOpacity
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        globalStyles.pV12,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {`${count} Closed`}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          {
            color: colors['lightTheme'].brandiesBlue,
          },
        ]}
      >
        {Strings.VIEW}
      </Text>
    </TouchableOpacity>
  );
};
