import { View } from 'react-native';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';

interface ReturnTabIconProps {
  label: string;
  isFocused: boolean;
}

export const ReturnTabIcon: React.FC<ReturnTabIconProps> = ({
  isFocused,
  label,
}) => {
  return (
    <View style={[globalStyles.pV10, globalStyles.flexColumnAlCenter]}>
      <SVGS.ReturnInActive
        fill={
          isFocused
            ? colors['lightTheme'].primary
            : colors['lightTheme'].davysGrey
        }
      />
      <Text
        style={[
          globalStyles.ttHovesMedium10,
          globalStyles.mT2,
          {
            color: isFocused
              ? colors['lightTheme'].primary
              : colors['lightTheme'].davysGrey,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};
