import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomNavigationStackParamList } from './stack-param-list';
import {
  CartScreen,
  HomeScreen,
  MoreOptionsScreen,
  OrdersScreen,
  ReturnsScreen,
} from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type TabProps = {};

export const BottomNavigationStack: React.FC<TabProps> = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name={ZONOAPPROUTES.HOME_SCREEN} component={HomeScreen} />
      <Tab.Screen name={ZONOAPPROUTES.CART_SCREEN} component={CartScreen} />
      <Tab.Screen
        name={ZONOAPPROUTES.MORE_OPTIONS_SCREEN}
        component={MoreOptionsScreen}
      />
      <Tab.Screen name={ZONOAPPROUTES.ORDERS_SCREEN} component={OrdersScreen} />
      <Tab.Screen
        name={ZONOAPPROUTES.RETURNS_SCREEN}
        component={ReturnsScreen}
      />
    </Tab.Navigator>
  );
};
