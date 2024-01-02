import { getDefaultHeaderHeight } from '@react-navigation/elements';
import { Platform, Text, View } from 'react-native';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { NofiticationBell } from '../bottom-navigation-stack';

interface HeaderProps {
  onPress?: () => void;
  title: string;
  backgroundColor?: string;
  textColor?: string;
  navigateToFeeds?: () => void;
  isBackNavigation?: boolean;
}
const ICON_SIZE = 25;
export const Header: React.FC<HeaderProps> = ({
  onPress,
  title,
  backgroundColor,
  textColor,
  navigateToFeeds,
  isBackNavigation = true,
}) => {
  const frame = useSafeAreaFrame();
  const insets = useSafeAreaInsets();
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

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
      {isBackNavigation && (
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
      )}
      <Text
        style={[
          globalStyles.poppinSemiBold18,
          isBackNavigation ? globalStyles.poppinSemiBold18 : globalStyles.poppinSemiBold24,
          !isBackNavigation && globalStyles.mL16,
          { color: textColor ?? colors['lightTheme'].textTertiary },
        ]}
      >
        {title}
      </Text>
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexRowAlCenterJcFlexEnd,
        ]}
      >
        {navigateToFeeds && (
          <NofiticationBell
            onPress={navigateToFeeds}
            selectedPrincipalAccount={selectedPrincipalAccount}
          />
        )}
      </View>
    </View>
  );
};
