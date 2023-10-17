import { getDefaultHeaderHeight } from '@react-navigation/elements';
import { Text, View } from 'react-native';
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
}
const ICON_SIZE = 25;
export const Header: React.FC<HeaderProps> = ({ onPress, title }) => {
  const frame = useSafeAreaFrame();
  const insets = useSafeAreaInsets();

  const headerHeight = getDefaultHeaderHeight(frame, false, insets.top);

  return (
    <View
      style={[
        globalStyles.bottomBorderR12,
        globalStyles.flexRowAlFlexEndJcFlexStart,
        globalStyles.alignItemsCenter,
        {
          height: headerHeight,
          backgroundColor: colors['lightTheme'].midnightBlue,
        },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        style={[globalStyles.mH4, globalStyles.pL8, globalStyles.pB4]}
      >
        <Icon
          name="left"
          type="antdesign"
          size={ICON_SIZE}
          color={colors['lightTheme'].secondary}
        />
      </TouchableOpacity>
      <Text
        style={[
          globalStyles.poppinSemiBold18,
          globalStyles.mL12,
          { color: colors['lightTheme'].textTertiary },
        ]}
      >
        {title}
      </Text>
    </View>
  );
};
