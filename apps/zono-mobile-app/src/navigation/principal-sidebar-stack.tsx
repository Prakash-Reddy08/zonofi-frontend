import { PrincipalSideBarStackParamList } from './stack-param-list';
import React from 'react';
import { HomeScreen } from '../screens';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  PrincipalSideBarStackHeader,
  SideDrawer,
  ZONOAPPROUTES,
  colors,
} from '@zonofi/zono-app';

const Drawer = createDrawerNavigator<PrincipalSideBarStackParamList>();
type DrawerProps = {};

export const PrincipalSideBarStack: React.FC<DrawerProps> = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        overlayColor: colors['lightTheme'].grey90Opacity,
      }}
      drawerContent={(props) => <SideDrawer props={props} />}
    >
      <Drawer.Screen
        name={ZONOAPPROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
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
                  navigation.openDrawer();
                }}
              />
            );
          },
        }}
      />
    </Drawer.Navigator>
  );
};
