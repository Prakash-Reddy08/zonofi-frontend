import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  getBottomTabBarHeight,
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  SVGS,
  ScreenProgressView,
  Strings,
  TabBar,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import { StyleSheet } from 'react-native';
import {
  MoreOptionsScreen,
  OffersScreen,
  ZonoDistributorHomeScreen,
  ZonoDistributorPrincipalSelectionScreen,
} from '../screens';
import { ZonoDistributorBottomNavigationStackParamList } from './stack-param-list';
import { SideDrawerStack } from './side-drawer-stack';

const Tab =
  createBottomTabNavigator<ZonoDistributorBottomNavigationStackParamList>();
type TabProps = {};

export const ZonoDistributorBottomNavigationStack: React.FC<TabProps> = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  const userData = useAppSelector(getUserData);
  const workspace = useAppSelector(getWorkspace);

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
        name={ZONOAPPROUTES.ZONO_DISTRIBUTOR_HOME_SCREEN}
        component={ZonoDistributorHomeScreen}
        initialParams={{
          bottomInsets: bottomInsets,
        }}
        options={{
          tabBarLabel: Strings.HOME,
          tabBarIcon: ({ focused }) => <SVGS.Home />,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.ZONO_DISTRIBUTOR_PRINCIPAL_SELECTION_SCREEN}
        component={ZonoDistributorPrincipalSelectionScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.BUY,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.MORE_OPTIONS_SCREEN}
        component={MoreOptionsScreen}
        options={{
          headerShown: false,
          tabBarLabel: Strings.ACTIONS,
          tabBarIcon: ({ focused }) => <SVGS.PlusIcon />,
        }}
      />
      {workspace.isSeller && (
        <Tab.Screen
          name={ZONOAPPROUTES.SELLER_SCREEN}
          component={ScreenProgressView}
          initialParams={{
            bottomInsets: bottomInsets,
          }}
          options={{
            headerShown: false,
            tabBarLabel: Strings.SELL,
            tabBarIcon: ({ focused }) => <SVGS.Sell />,
          }}
        />
      )}
      {!workspace.isSeller && (
        <Tab.Screen
          name={ZONOAPPROUTES.OFFERS_SCREEN}
          component={OffersScreen}
          initialParams={{
            bottomInsets: bottomInsets,
          }}
          options={{
            headerShown: false,
            tabBarLabel: Strings.OFFERS,
            tabBarIcon: ({ focused }) => <SVGS.OfferIcon />,
          }}
        />
      )}
      <Tab.Screen
        name={ZONOAPPROUTES.THREAD_SCREEN}
        component={ScreenProgressView}
        initialParams={{
          bottomInsets: bottomInsets,
        }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.THREADS,
          tabBarIcon: ({ focused }) => <SVGS.Threads />,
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
