import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Pressable, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import { Copilot } from '../types';
import { Text } from '../common';

interface TabBarItemProps {
  isFocused: boolean;
  options: BottomTabNavigationOptions;
  onPress?: () => void;
  onLongPress?: () => void;
  label: string;
  routeName: string;
  copilot?: Copilot;
}

const getSvg = (routeName, isFocused) => {
  const inactiveIcons = {
    [ZONOAPPROUTES.HOME_SCREEN]: isFocused
      ? SVGS['ZotokCircle']
      : SVGS['ZotokCircleDarkGrey'],
    [ZONOAPPROUTES.ZONO_DISTRIBUTOR_HOME_SCREEN]: isFocused
      ? SVGS['ZotokCircle']
      : SVGS['ZotokCircleDarkGrey'],
    [ZONOAPPROUTES.OFFERS_SCREEN]: SVGS['OfferIcon'],
    [ZONOAPPROUTES.SALES_REP_HOME_SCREEN]: isFocused
      ? SVGS['ZotokCircle']
      : SVGS['ZotokCircleDarkGrey'],
    [ZONOAPPROUTES.CUSTOMERS_SCREEN]: isFocused
      ? SVGS['Customers']
      : SVGS['CustomersBlack'],
    [ZONOAPPROUTES.DAYBOOK_SCREEN]: isFocused
      ? SVGS['Daybook']
      : SVGS['DaybookBlack'],
    [ZONOAPPROUTES.ACCOUNT_SCREEN]: SVGS['Settings'],
    [ZONOAPPROUTES.CART_STACK]: SVGS['CartGrey'],
    [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['OrderInActive'],
    [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['ReturnInActive'],
    [ZONOAPPROUTES.ZONO_DISTRIBUTOR_PRINCIPAL_SELECTION_SCREEN]: SVGS['Buy'],
    [ZONOAPPROUTES.SELLER_SCREEN]: SVGS['Sell'],
    [ZONOAPPROUTES.THREAD_SCREEN]: SVGS['Threads'],
  };

  return inactiveIcons[routeName];
};

const toShow = {
  [ZONOAPPROUTES.HOME_SCREEN]: true,
  [ZONOAPPROUTES.CART_STACK]: true,
  [ZONOAPPROUTES.ORDERS_SCREEN]: true,
  [ZONOAPPROUTES.RETURNS_SCREEN]: true,
  [ZONOAPPROUTES.CART_SCREEN]: false,
  [ZONOAPPROUTES.PRODUCTS_SCREEN]: false,
  [ZONOAPPROUTES.ZONO_DISTRIBUTOR_HOME_SCREEN]: true,
  [ZONOAPPROUTES.ZONO_DISTRIBUTOR_PRINCIPAL_SELECTION_SCREEN]: true,
  [ZONOAPPROUTES.SELLER_SCREEN]: true,
  [ZONOAPPROUTES.THREAD_SCREEN]: true,
  [ZONOAPPROUTES.OFFERS_SCREEN]: true,
  [ZONOAPPROUTES.SALES_REP_HOME_SCREEN]: true,
  [ZONOAPPROUTES.CUSTOMERS_SCREEN]: true,
  [ZONOAPPROUTES.DAYBOOK_SCREEN]: true,
};

export const TabBarItem: React.FC<TabBarItemProps> = ({
  isFocused,
  options,
  onPress,
  onLongPress,
  label,
  routeName,
  copilot,
}) => {
  const SVG = getSvg(routeName, isFocused);

  const isVisible = toShow[routeName];
  return (
    isVisible && (
      <Pressable
        {...copilot}
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        accessibilityLabel={options.tabBarAccessibilityLabel}
        testID={options.tabBarTestID}
        onPress={onPress}
        onLongPress={onLongPress}
        style={[globalStyles.flex1]}
      >
        <View style={[globalStyles.pV10, globalStyles.flexColumnAlCenter]}>
          <SVG
            fill={
              !isFocused
                ? colors['lightTheme'].tabBar.inActive
                : colors['lightTheme'].tabBar.active
            }
          />
          <Text
            style={[
              globalStyles.ttHovesDemiBold12,
              routeName === ZONOAPPROUTES.HOME_SCREEN
                ? globalStyles.mT6
                : globalStyles.mT2,
              {
                color: !isFocused
                  ? colors['lightTheme'].tabBar.inActive
                  : colors['lightTheme'].tabBar.active,
              },
            ]}
          >
            {label}
          </Text>
        </View>
      </Pressable>
    )
  );
};
