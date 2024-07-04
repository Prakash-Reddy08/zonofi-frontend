import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import {
  CustomerFirmDetailsScreen,
  SellerCustomerDetailScreen,
} from '../screens';

const Stack = createNativeStackNavigator();
type CustomertackProps = {};

export const CustomerStack: React.FC<CustomertackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.SELLER_CUSTOMER_SCREEN}
        component={SellerCustomerDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN}
        component={CustomerFirmDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
