import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomNavigationStackParamList } from './stack-param-list';
import {
  CartScreen,
  MoreOptionsScreen,
  OrdersScreen,
  ReturnsScreen,
} from '../screens';
import {
  SVGS,
  Strings,
  TabBarX,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { PrincipalSideBarStack } from './principal-sidebar-stack';
import { StyleSheet } from 'react-native';
import {
  getActivePOOrderLines,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type TabProps = {};

export const BottomNavigationStack: React.FC<TabProps> = () => {
  const cartCount = useAppSelector(getActivePOOrderLines)?.length;

  return (
    <Tab.Navigator
      tabBar={(props) => <TabBarX bottomTabBarProps={props} />}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors['lightTheme'].secondary,
        tabBarInactiveTintColor: colors['lightTheme'].grey,
        tabBarStyle: [
          globalStyles.pT5,
          styles.tabBarStyle,
          {
            backgroundColor: colors['lightTheme'].midnightBlue,
          },
        ],
        tabBarLabelStyle: [globalStyles.poppinBold10, globalStyles.mB5],
      }}
    >
      <Tab.Screen
        name={ZONOAPPROUTES.PRINCIPAL_SIDEBAR_STACK}
        component={PrincipalSideBarStack}
        options={{
          tabBarLabel: Strings.HOME,
          tabBarIcon: ({ focused }) => <SVGS.Home />,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.CART_SCREEN}
        component={CartScreen}
        options={{
          tabBarLabel: Strings.CART,
          tabBarIcon: ({ focused }) => <SVGS.Cart />,
          ...(cartCount > 0 ? { tabBarBadge: cartCount } : {}),
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.MORE_OPTIONS_SCREEN}
        component={MoreOptionsScreen}
        options={{
          tabBarLabel: Strings.MORE_OPTIONS,
          tabBarIcon: ({ focused }) => <SVGS.MoreOptions />,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.ORDERS_SCREEN}
        component={OrdersScreen}
        options={{
          tabBarLabel: Strings.ORDERS,
          tabBarIcon: ({ focused }) => <SVGS.Orders />,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.RETURNS_SCREEN}
        component={ReturnsScreen}
        options={{
          tabBarLabel: Strings.RETURNS,
          tabBarIcon: ({ focused }) => <SVGS.Returns />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    borderTopWidth: 0,
    height: 60,
    alignItems: 'center',
    elevation: 10,
  },
});
