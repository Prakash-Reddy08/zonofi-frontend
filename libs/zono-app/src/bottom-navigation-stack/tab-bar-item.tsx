import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';

interface TabBarItemProps {
  isFocused: boolean;
  options: BottomTabNavigationOptions;
  onPress?: () => void;
  onLongPress?: () => void;
  label: string;
  routeName: string;
}

const activeIcons = {
  [ZONOAPPROUTES.PRINCIPAL_SIDEBAR_STACK]: SVGS['Home'],
  [ZONOAPPROUTES.CART_SCREEN]: SVGS['Cart'],
  [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['Orders'],
  [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['Returns'],
};
const inactiveIcons = {
  [ZONOAPPROUTES.PRINCIPAL_SIDEBAR_STACK]: SVGS['HomeInActive'],
  [ZONOAPPROUTES.CART_SCREEN]: SVGS['CartInActive'],
  [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['OrderInActive'],
  [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['ReturnInActive'],
};

export const TabBarItem: React.FC<TabBarItemProps> = ({
  isFocused,
  options,
  onPress,
  onLongPress,
  label,
  routeName,
}) => {
  const SVG = isFocused ? activeIcons[routeName] : inactiveIcons[routeName];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      testID={options.tabBarTestID}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <View style={[globalStyles.pV10, globalStyles.flexColumnAlCenter]}>
        <SVG />
        <Text
          style={[
            globalStyles.poppinMedium10,
            globalStyles.mT2,
            {
              color: isFocused
                ? colors['lightTheme'].textTertiary
                : colors['lightTheme'].grey75Opacity,
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
};
