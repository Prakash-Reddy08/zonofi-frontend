import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomNavigationStackParamList } from './stack-param-list';
import {
  CartScreen,
  HomeScreen,
  MoreOptionsScreen,
  OrdersScreen,
  ReturnsScreen,
} from '../screens';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type TabProps = {};

export const BottomNavigationStack: React.FC<TabProps> = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="HomeScreen" component={HomeScreen} />
      <Tab.Screen name="CartScreen" component={CartScreen} />
      <Tab.Screen name="MoreOptionsScreen" component={MoreOptionsScreen} />
      <Tab.Screen name="OrdersScreen" component={OrdersScreen} />
      <Tab.Screen name="ReturnsScreen" component={ReturnsScreen} />
    </Tab.Navigator>
  );
};
