import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import { AppName, Copilot } from '../types';
import UltimateConfig from 'react-native-ultimate-config';

interface TabBarItemProps {
  isFocused: boolean;
  options: BottomTabNavigationOptions;
  onPress?: () => void;
  onLongPress?: () => void;
  label: string;
  routeName: string;
  copilot?: Copilot;
}

const Icons = {
  [ZONOAPPROUTES.HOME_SCREEN]: SVGS['HomeInActive'],
  [ZONOAPPROUTES.SALES_REP_HOME_SCREEN]: SVGS['HomeInActive'],
  [ZONOAPPROUTES.ROUTES_SCREEN]: SVGS['Billed'],
  [ZONOAPPROUTES.DAYBOOK_SCREEN]: SVGS['LedgerBook'],
  [ZONOAPPROUTES.ACCOUNT_SCREEN]: SVGS['Calendar'],
  [ZONOAPPROUTES.CART_STACK]: SVGS['CartInActive'],
  [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['OrderInActive'],
  [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['ReturnInActive'],
};

const getSvg = (routeName, isFocused) => {
  const inactiveIcons = {
    [ZONOAPPROUTES.HOME_SCREEN]: isFocused
      ? SVGS['HomeInActive']
      : SVGS['ZonoGrey'],
    [ZONOAPPROUTES.SALES_REP_HOME_SCREEN]: SVGS['HomeInActive'],
    [ZONOAPPROUTES.CUSTOMERS_SCREEN]: SVGS['Customers'],
    [ZONOAPPROUTES.DAYBOOK_SCREEN]: SVGS['Daybook'],
    [ZONOAPPROUTES.ACCOUNT_SCREEN]: SVGS['Settings'],
    [ZONOAPPROUTES.CART_STACK]: SVGS['CartGrey'],
    [ZONOAPPROUTES.ORDERS_SCREEN]: SVGS['OrderInActive'],
    [ZONOAPPROUTES.RETURNS_SCREEN]: SVGS['ReturnInActive'],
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
};

// const toShow = {
//   [ZONOAPPROUTES.HOME_SCREEN]: true,
//   [ZONOAPPROUTES.CART_STACK]: true,
//   [ZONOAPPROUTES.ORDERS_SCREEN]: true,
//   [ZONOAPPROUTES.RETURNS_SCREEN]: true,
//   [ZONOAPPROUTES.CART_SCREEN]: false,
//   [ZONOAPPROUTES.PRODUCTS_SCREEN]: false,
// };
export const TabBarItem: React.FC<TabBarItemProps> = ({
  isFocused,
  options,
  onPress,
  onLongPress,
  label,
  routeName,
  copilot,
}) => {
  const SVG =
    // isFocused
    //   ? Icons[routeName]
    //   :
    UltimateConfig.APP_NAME === AppName.PHARMCONNECT
      ? Icons[routeName]
      : getSvg(routeName, isFocused);

  const isVisible =
    UltimateConfig.APP === AppName.SALES_REP ? true : toShow[routeName];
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
        style={[
          globalStyles.flex1,

          {
            borderTopColor:
              UltimateConfig.APP === AppName.SALES_REP
                ? isFocused
                  ? colors['lightTheme'].persianBlue
                  : colors['lightTheme'].secondary
                : isFocused
                ? colors['lightTheme'].primary
                : colors['lightTheme'].secondary,
            borderTopWidth: 2,
            borderStyle: 'solid',
          },
        ]}
      >
        <View style={[globalStyles.pV10, globalStyles.flexColumnAlCenter]}>
          <SVG
            fill={
              !isFocused
                ? UltimateConfig.APP_NAME === AppName.PHARMCONNECT
                  ? colors['lightTheme'].davysGrey
                  : colors['lightTheme'].grey50Opacity
                : UltimateConfig.APP === AppName.SALES_REP
                ? colors['lightTheme'].persianBlue
                : colors['lightTheme'].primary
            }
          />
          <Text
            style={[
              globalStyles.poppinMedium10,
              routeName === ZONOAPPROUTES.HOME_SCREEN
                ? globalStyles.mT6
                : globalStyles.mT2,
              {
                color: !isFocused
                  ? UltimateConfig.APP_NAME === AppName.PHARMCONNECT
                    ? colors['lightTheme'].davysGrey
                    : colors['lightTheme'].grey50Opacity
                  : UltimateConfig.APP === AppName.SALES_REP
                  ? colors['lightTheme'].persianBlue
                  : colors['lightTheme'].primary,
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
