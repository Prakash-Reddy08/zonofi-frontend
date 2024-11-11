import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomNavigationStackParamList } from './stack-param-list';
import {
  DayBookScreen,
  HomeScreen,
  MoreOptionsScreen,
  OffersScreen,
  ThreadsScreen,
  PrincipalSelectionScreen,
} from '../screens';
import {
  Strings,
  TabBar,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { StyleSheet } from 'react-native';
import {
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();

export const BottomNavigationStack: React.FC = () => {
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
        tabBarLabelStyle: [globalStyles.ttHovesBold10, globalStyles.mB5],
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
          headerShown: false,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.THREAD_SCREEN}
        component={ThreadsScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.THREADS,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.MORE_OPTIONS_SCREEN}
        component={MoreOptionsScreen}
        options={{
          headerShown: false,
          tabBarLabel: Strings.ACTIONS,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN}
        component={PrincipalSelectionScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.BUY,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.DAYBOOK_SCREEN}
        component={DayBookScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.DAYBOOK,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.OFFERS_SCREEN}
        component={OffersScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.OFFERS,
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
