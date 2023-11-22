import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomNavigationStackParamList } from './stack-param-list';
import {
  CartScreen,
  HomeScreen,
  MoreOptionsScreen,
  OrdersScreen,
  PoDetailsScreen,
  ProductsScreen,
  ReturnsScreen,
} from '../screens';
import {
  PrincipalSideBarStackHeader,
  SVGS,
  Strings,
  TabBar,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  Header,
} from '@zonofi/zono-app';
import { PrincipalSideBarStack } from './principal-sidebar-stack';
import { StyleSheet } from 'react-native';
import {
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { CartStack } from './cart-stack';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type TabProps = {};

export const BottomNavigationStack: React.FC<TabProps> = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar bottomTabBarProps={props} />}
      screenOptions={{
        tabBarActiveTintColor: colors['lightTheme'].primary,
        tabBarInactiveTintColor: colors['lightTheme'].davysGrey,
        tabBarStyle: [
          globalStyles.pT5,
          styles.tabBarStyle,
          {
            backgroundColor: colors['lightTheme'].primary,
          },
        ],
        tabBarLabelStyle: [globalStyles.poppinBold10, globalStyles.mB5],
      }}
    >
      <Tab.Screen
        name={ZONOAPPROUTES.HOME_SCREEN}
        component={HomeScreen}
        initialParams={{
          bottomInsets: bottomInsets,
        }}
        options={{
          tabBarLabel: Strings.HOME,
          tabBarIcon: ({ focused }) => <SVGS.Home />,
          header: ({ navigation, route }) => {
            return (
              <PrincipalSideBarStackHeader
                navigateToFeeds={() => {
                  //@ts-ignore
                  if (route.params?.onPressFeeds) {
                    //@ts-ignore
                    route.params?.onPressFeeds();
                  }
                }}
                openDrawer={() => {
                  navigation.navigate(ZONOAPPROUTES.PRINCIPAL_STACK, {
                    screen: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
                  });
                  // navigation.openDrawer();
                }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.CART_SCREEN}
        component={CartScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{ headerShown: false }}
      />
      {/* <Tab.Screen
        name={ZONOAPPROUTES.CART_STACK}
        component={CartStack}
        options={{
          headerShown: false,
          tabBarLabel: Strings.CART,
          tabBarIcon: ({ focused }) => <SVGS.Cart />,
        }}
      /> */}
      <Tab.Screen
        name={ZONOAPPROUTES.MORE_OPTIONS_SCREEN}
        component={MoreOptionsScreen}
        options={{
          headerShown: false,
          tabBarLabel: Strings.MORE_OPTIONS,
          tabBarIcon: ({ focused }) => <SVGS.MoreOptions />,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.ORDERS_SCREEN}
        component={OrdersScreen}
        initialParams={{
          bottomInsets: bottomInsets,
        }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.ORDERS,
          tabBarIcon: ({ focused }) => <SVGS.Orders />,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.RETURNS_SCREEN}
        component={ReturnsScreen}
        initialParams={{
          bottomInsets: bottomInsets,
        }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.RETURNS,
          tabBarIcon: ({ focused }) => <SVGS.Returns />,
        }}
      />

      <Tab.Screen
        name={ZONOAPPROUTES.PRODUCTS_SCREEN}
        component={ProductsScreen}
        options={{ headerShown: false }}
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
