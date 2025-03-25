import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  BottomNavigationStackParamList,
  ErrorBoundary,
  FallbackWithNavigation,
} from '@zonofi/zono-app';
import {
  DayBookScreen,
  HomeScreen,
  MoreOptionsScreen,
  OffersScreen,
  ThreadsScreen,
  PrincipalSelectionScreen,
  PromotionsListScreen,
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
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React from 'react';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();

interface TabBarItemProps {
  name: keyof BottomNavigationStackParamList;
  component: any;
  tabBarLabel: string;
}

const distributorStackList: TabBarItemProps[] = [
  {
    name: ZONOAPPROUTES.HOME_SCREEN,
    component: HomeScreen,
    tabBarLabel: Strings.HOME,
  },
  {
    name: ZONOAPPROUTES.THREAD_SCREEN,
    component: ThreadsScreen,
    tabBarLabel: Strings.THREADS,
  },
  {
    name: ZONOAPPROUTES.MORE_OPTIONS_SCREEN,
    component: MoreOptionsScreen,
    tabBarLabel: Strings.ACTIONS,
  },
  {
    name: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
    component: PrincipalSelectionScreen,
    tabBarLabel: Strings.BUY,
  },
  {
    name: ZONOAPPROUTES.OFFERS_SCREEN,
    component: OffersScreen,
    tabBarLabel: Strings.OFFERS,
  },
];

const salesStackList: TabBarItemProps[] = [
  {
    name: ZONOAPPROUTES.HOME_SCREEN,
    component: HomeScreen,
    tabBarLabel: Strings.HOME,
  },
  {
    name: ZONOAPPROUTES.THREAD_SCREEN,
    component: ThreadsScreen,
    tabBarLabel: Strings.THREADS,
  },
  {
    name: ZONOAPPROUTES.MORE_OPTIONS_SCREEN,
    component: MoreOptionsScreen,
    tabBarLabel: Strings.ACTIONS,
  },
  {
    name: ZONOAPPROUTES.DAYBOOK_SCREEN,
    component: DayBookScreen,
    tabBarLabel: Strings.DAYBOOK,
  },
  {
    name: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
    component: PromotionsListScreen,
    tabBarLabel: Strings.PROMOTIONS,
  },
];

const sellerStackList: TabBarItemProps[] = [
  {
    name: ZONOAPPROUTES.HOME_SCREEN,
    component: HomeScreen,
    tabBarLabel: Strings.HOME,
  },
  {
    name: ZONOAPPROUTES.THREAD_SCREEN,
    component: ThreadsScreen,
    tabBarLabel: Strings.THREADS,
  },
  {
    name: ZONOAPPROUTES.MORE_OPTIONS_SCREEN,
    component: MoreOptionsScreen,
    tabBarLabel: Strings.ACTIONS,
  },
  {
    name: ZONOAPPROUTES.DAYBOOK_SCREEN,
    component: DayBookScreen,
    tabBarLabel: Strings.DAYBOOK,
  },
  {
    name: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
    component: PromotionsListScreen,
    tabBarLabel: Strings.PROMOTIONS,
  },
];

export const BottomNavigationStack: React.FC = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  const loggedInUserType = useGetLoggedInUserType();

  const BottomNavigationStackRouteList: TabBarItemProps[] =
    loggedInUserType === 'distributor'
      ? distributorStackList
      : loggedInUserType === 'sales'
      ? salesStackList
      : sellerStackList;

  return (
    <ErrorBoundary fallback={<FallbackWithNavigation />}>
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
          headerShown: false,
        }}
      >
        {BottomNavigationStackRouteList.map(
          ({ name, component, tabBarLabel }) => (
            <Tab.Screen
              name={name}
              component={component}
              initialParams={{ bottomInsets: bottomInsets }}
              options={{ tabBarLabel }}
            />
          )
        )}
      </Tab.Navigator>
    </ErrorBoundary>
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
