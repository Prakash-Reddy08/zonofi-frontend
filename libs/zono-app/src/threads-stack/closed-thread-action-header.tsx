import { TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import { Strings } from '../constants';

interface Props {
  onPress: () => void;
  count: number;
}

export const ClosedThreadActionHeader: React.FC<Props> = ({
  onPress,
  count,
}) => {
  if (count === 0) return null;
  return (
    <TouchableOpacity
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        globalStyles.pV12,
        {
          backgroundColor: colors['lightTheme'].cloudedPearl
        }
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
