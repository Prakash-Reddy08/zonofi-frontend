import { PrincipalSideBarStackParamList } from './stack-param-list';
import React from 'react';
import { HomeScreen } from '../screens';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  PrincipalSideBarStackHeader,
  SideDrawer,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import {
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

const Drawer = createDrawerNavigator<PrincipalSideBarStackParamList>();
type DrawerProps = {};

export const PrincipalSideBarStack: React.FC<DrawerProps> = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  return (
    <Drawer.Navigator drawerContent={(props) => <SideDrawer props={props} />}>
      <Drawer.Screen
        name={ZONOAPPROUTES.HOME_SCREEN}
        component={HomeScreen}
        initialParams={{
          bottomInsets: bottomInsets,
        }}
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
