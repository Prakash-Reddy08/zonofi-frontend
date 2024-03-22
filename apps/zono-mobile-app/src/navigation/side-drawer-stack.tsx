import { createDrawerNavigator } from '@react-navigation/drawer';
import {
    ACTUAL_WIDTH,
    MainSideDrawer,
    ZONOAPPROUTES,
    colors,
} from '@zonofi/zono-app';
import { SideDrawerStackParamList } from './stack-param-list';
import { ZonoDistributorBottomNavigationStack } from './zono-distributor-bottom-navigation-stack';

export const SideDrawerStack: React.FC<{}> = () => {
  const Drawer = createDrawerNavigator<SideDrawerStackParamList>();
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: ACTUAL_WIDTH * 0.85,
          backgroundColor: colors['lightTheme'].white,
          borderBottomRightRadius: 16,
          borderTopRightRadius: 16,
        },
      }}
      drawerContent={(props) => <MainSideDrawer {...props} />}
    >
      <Drawer.Screen
        name={ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK}
        component={ZonoDistributorBottomNavigationStack}
      />
    </Drawer.Navigator>
  );
};
