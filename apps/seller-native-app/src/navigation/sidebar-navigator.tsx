import React from 'react';
import {
  useNavigationBuilder,
  createNavigatorFactory,
  TabRouter,
  TabRouterOptions,
  TabActions,
  DefaultNavigatorOptions,
  ParamListBase,
  TabNavigationState,
  TabActionHelpers,
} from '@react-navigation/native';
import { BottomTabView } from '@react-navigation/bottom-tabs';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
  StyleProp,
  TextStyle,
} from 'react-native';
import { SCREEN_HEIGHT } from '@gorhom/bottom-sheet';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import { ScreenProps } from 'react-native-screens';

interface SidebarNavigationConfig {
  sideBarStyle?: StyleProp<ViewStyle>;
  sideBarActiveTintColor?: string;
  sideBarInactiveTintColor?: string;
  sideBarActiveBackgroundColor?: string;
  sideBarInactiveBackgroundColor?: string;
  sideBarItemStyle?: StyleProp<ViewStyle>;
}

interface SidebarNavigationOptions {
  title: string;
  sideBarIcon?: (props: {
    focused: boolean;
    color: string;
    size: number;
  }) => React.ReactNode;
  sideBarIconStyle?: StyleProp<TextStyle>;
  sideBarLabel?:
    | string
    | ((props: { focused: boolean; color: string }) => React.ReactNode);
  sideBarLabelStyle?: StyleProp<TextStyle>;
  tabBarBadge?: number | string;
  tabBarBadgeStyle?: StyleProp<TextStyle>;
}

type SidebarNavigationEventMap = {
  tabPress: {
    data: { isAlreadyFocused: boolean };
    canPreventDefault: true;
  };
};

type SideBarNavigatorProps = DefaultNavigatorOptions<
  ParamListBase,
  TabNavigationState<ParamListBase>,
  SidebarNavigationOptions,
  SidebarNavigationEventMap
> & {
  children?: React.ReactNode;
  backBehavior?: 'initialRoute' | 'firstRoute' | 'history' | 'order' | 'none';
  initialRouteName?: string;
} & TabRouterOptions &
  SidebarNavigationConfig;

const isFocused = (currIndex: number, routeIndex: number) => {
  return currIndex === routeIndex;
};

export const SideBarNavigator: React.FC<SideBarNavigatorProps> = ({
  children,
  backBehavior,
  initialRouteName,
  sideBarStyle,
  sideBarActiveBackgroundColor,
  sideBarActiveTintColor,
  sideBarInactiveBackgroundColor,
  sideBarInactiveTintColor,
  sideBarItemStyle,
}) => {
  const { state, navigation, NavigationContent, descriptors } =
    useNavigationBuilder<
      TabNavigationState<ParamListBase>,
      TabRouterOptions,
      TabActionHelpers<ParamListBase>,
      SidebarNavigationOptions,
      SidebarNavigationEventMap
    >(TabRouter, {
      children,
      backBehavior,
      initialRouteName,
    });
  return (
    <NavigationContent>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View
          style={[
            {
              flexDirection: 'column',
              flex: 1,
            },
            sideBarStyle,
          ]}
        >
          {state.routes.map((route, i) => (
            <Pressable
              key={route.key}
              style={[
                {
                  backgroundColor: isFocused(state.index, i)
                    ? sideBarActiveBackgroundColor
                    : sideBarInactiveBackgroundColor,
                },
                sideBarItemStyle,
              ]}
              onPress={() => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (event.type === 'tabPress') {
                  navigation.dispatch({
                    ...TabActions.jumpTo(route.name),
                    target: state.key,
                  });
                }
              }}
            >
              {descriptors[route.key].options.sideBarIcon &&
                descriptors[route.key].options.sideBarIcon({
                  color: 'red',
                  focused: isFocused(state.index, i),
                  size: 22,
                })}
              <Text
                key={route.key}
                style={[
                  {
                    color: isFocused(state.index, i)
                      ? sideBarActiveTintColor
                      : sideBarInactiveTintColor,
                  },
                  descriptors[route.key].options.sideBarLabelStyle,
                ]}
              >
                {descriptors[route.key].options.title || route.name}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={{ flex: 3 }}>
          {state.routes.map((route, i) => {
            return (
              <View
                key={route.key}
                style={[
                  StyleSheet.absoluteFill,
                  { display: i === state.index ? 'flex' : 'none' },
                ]}
              >
                {descriptors[route.key].render()}
              </View>
            );
          })}
        </View>
      </View>
    </NavigationContent>
  );
};

export const createSideBarNavigator = createNavigatorFactory<
  TabNavigationState<ParamListBase>,
  SidebarNavigationOptions,
  SidebarNavigationEventMap,
  typeof SideBarNavigator
>(SideBarNavigator);
