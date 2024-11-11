import { TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

interface HeaderProps {
  onPress?: () => void;
  title: string;
  textColor?: string;
}
export const Header: React.FC<HeaderProps> = ({
  onPress,
  title,
  textColor,
}) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        globalStyles.bottomBorderR12,
        globalStyles.flexRowAlCenterJcFlexStart,
        globalStyles.pT16,
        globalStyles.pB20,
        {
          marginTop: insets.top,
          backgroundColor: colors['lightTheme'].header,
        },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        style={[globalStyles.mH4, globalStyles.pB4]}
      >
        <SVGS.BackIcon />
      </TouchableOpacity>
      <Text
        style={[
          globalStyles.ttHovesDemiBold18,
          { color: textColor ?? colors['lightTheme'].textFive },
        ]}
      >
        {title}
      </Text>
    </View>
  );
};
