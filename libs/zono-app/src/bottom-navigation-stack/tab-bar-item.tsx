import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { colors, globalStyles, fonts } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import { AppName, Copilot } from '../types';
import UltimateConfig from 'react-native-ultimate-config';
import { getWorkspace, store } from '@zonofi/seller-rtk-store';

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
    [ZONOAPPROUTES.ZONO_DISTRIBUTOR_HOME_SCREEN]: isFocused
      ? SVGS['HomeInActive']
      : SVGS['ZonoGrey'],
    [ZONOAPPROUTES.OFFERS_SCREEN]: SVGS['OfferIcon'],
    [ZONOAPPROUTES.SALES_REP_HOME_SCREEN]: SVGS['HomeInActive'],
    [ZONOAPPROUTES.CUSTOMERS_SCREEN]: SVGS['Customers'],
    [ZONOAPPROUTES.DAYBOOK_SCREEN]: SVGS['Daybook'],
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
  const workspace = getWorkspace(store.getState());
  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;
  const SVG =
    // isFocused
    //   ? Icons[routeName]
    //   :
    UltimateConfig.APP_NAME === AppName.PHARMCONNECT
      ? Icons[routeName]
      : getSvg(routeName, isFocused);

  const isVisible = workspace.isSeller ? true : toShow[routeName];
  return (
    isVisible && (
      <Pressable
        {...copilot}
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        accessibilityLabel={options.tabBarAccessibilityLabel}
        testID={options.tabBarTestID}
        onPress={label === 'Threads' ? null : onPress}
        onLongPress={onLongPress}
        style={[
          globalStyles.flex1,

          {
            borderTopColor: workspace.isSeller
              ? isFocused
                ? colors['lightTheme'].persianBlue
                : colors['lightTheme'].secondary
              : isFocused
              ? colors['lightTheme'].tabBar.active
              : colors['lightTheme'].secondary,
            borderTopWidth: 2,
            borderStyle: 'solid',
          },
        ]}
      >
        <View style={[globalStyles.pV10, globalStyles.flexColumnAlCenter]}>
          {label === 'Threads' ? (
            <View
              style={{
                backgroundColor: '#0000000F',
                position: 'absolute',
                top: -2,
              }}
            >
              <Text
                style={[
                  globalStyles.padding1,
                  globalStyles.p2,
                  {
                    fontSize: 8,
                    ...fonts.ttHovesDemiBold,
                    color: '#172B4D',
                  },
                ]}
              >
                COMING SOON
              </Text>
            </View>
          ) : null}
          <SVG
            fill={
              !isFocused
                ? colors['lightTheme'].tabBar.inActive
                : workspace.isSeller
                ? colors['lightTheme'].persianBlue
                : colors['lightTheme'].tabBar.active
            }
          />
          <Text
            style={[
              globalStyles.poppinMedium10,
              isZonoDigital && {
                ...fonts.ttHovesDemiBold,
                fontSize: 12,
              },
              routeName === ZONOAPPROUTES.HOME_SCREEN
                ? globalStyles.mT6
                : globalStyles.mT2,
              {
                color: !isFocused
                  ? UltimateConfig.APP_NAME === AppName.PHARMCONNECT
                    ? colors['lightTheme'].davysGrey
                    : colors['lightTheme'].grey50Opacity
                  : workspace.isSeller
                  ? colors['lightTheme'].persianBlue
                  : UltimateConfig.APP_NAME === AppName.PHARMCONNECT
                  ? colors['lightTheme'].primary
                  : colors['lightTheme'].black,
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
