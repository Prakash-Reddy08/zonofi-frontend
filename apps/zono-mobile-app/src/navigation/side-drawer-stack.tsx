import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  ACTUAL_WIDTH,
  InviteUserType,
  MainSideDrawer,
  ZONOAPPROUTES,
  colors,
} from '@zonofi/zono-app';
import { SideDrawerStackParamList } from './stack-param-list';
import { ZonoDistributorBottomNavigationStack } from './zono-distributor-bottom-navigation-stack';
import { getUserData, store } from '@zonofi/seller-rtk-store';
import { BottomNavigationSalesRepStack } from './bottom-navigation-stack-sales-rep';

export const SideDrawerStack: React.FC<{}> = () => {
  const Drawer = createDrawerNavigator<SideDrawerStackParamList>();
  const isSalesRoleEnabled =
    getUserData(store.getState())?.inviteUserType === InviteUserType.SALES;
  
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
      {!isSalesRoleEnabled && (
        <Drawer.Screen
          name={ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK}
          component={ZonoDistributorBottomNavigationStack}
        />
      )}
      {isSalesRoleEnabled && (
        <Drawer.Screen
          name={ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP}
          component={BottomNavigationSalesRepStack}
        />
      )}
    </Drawer.Navigator>
  );
};
