import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import {
  CustomerCFAsPreviewScreen,
  CustomerFirmDetailsScreen,
  CustomerSelectionScreen,
  SellerCustomerDetailScreen,
} from '../screens';
import { CustomerStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<CustomerStackParamList>();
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
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMERS_SELECTION_SCREEN}
        component={CustomerSelectionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMER_CFA_PREVIEW_SCREEN}
        component={CustomerCFAsPreviewScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
