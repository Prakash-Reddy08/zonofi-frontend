import { getDefaultHeaderHeight } from '@react-navigation/elements';
import { Platform, Text, View } from 'react-native';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

interface HeaderProps {
  onPress?: () => void;
  title: string;
  backgroundColor?: string;
  textColor?: string;
}
const ICON_SIZE = 25;
export const Header: React.FC<HeaderProps> = ({
  onPress,
  title,
  backgroundColor,
  textColor,
}) => {
  const frame = useSafeAreaFrame();
  const insets = useSafeAreaInsets();

  const headerHeight = getDefaultHeaderHeight(frame, false, insets.top);

  return (
    <View
      style={[
        globalStyles.bottomBorderR12,
        globalStyles.flexRowAlCenterJcFlexStart,
        {
          height: headerHeight,
          backgroundColor: backgroundColor ?? colors['lightTheme'].primary,
          paddingTop: Platform.OS === 'ios' ? 15 : 0,
        },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        style={[globalStyles.mH4, globalStyles.pB4]}
      >
        <Icon
          name="left"
          type="antdesign"
          size={ICON_SIZE}
          color={textColor ?? colors['lightTheme'].secondary}
        />
      </TouchableOpacity>
      <Text
        style={[
          globalStyles.poppinSemiBold18,
          { color: textColor ?? colors['lightTheme'].textTertiary },
        ]}
      >
        {title}
      </Text>
    </View>
  );
};
