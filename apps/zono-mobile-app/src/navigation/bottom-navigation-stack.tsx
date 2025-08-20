import React from 'react';
import {
  BottomNavigationStackParamList,
  ErrorBoundary,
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
import { Strings, TabBar, ZONOAPPROUTES } from '@zonofi/zono-app';
import {
  getBottomTabBarHeight,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();

interface TabBarItemProps {
  name: keyof BottomNavigationStackParamList;
  component: any;
  tabBarLabel: string;
}

export const BottomNavigationStack: React.FC = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight],
  );
  const loggedInUserType = useGetLoggedInUserType();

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

  const BottomNavigationStackRouteList: TabBarItemProps[] =
    loggedInUserType === 'distributor' ? distributorStackList : sellerStackList;

  return (
    <ErrorBoundary>
      <Tab.Navigator
        tabBar={(props) => <TabBar bottomTabBarProps={props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        {BottomNavigationStackRouteList.map(
          ({ name, component, tabBarLabel }, index) => (
            <Tab.Screen
              key={index}
              name={name}
              component={component}
              initialParams={{ bottomInsets: bottomInsets }}
              options={{ tabBarLabel }}
            />
          ),
        )}
      </Tab.Navigator>
    </ErrorBoundary>
  );
};
