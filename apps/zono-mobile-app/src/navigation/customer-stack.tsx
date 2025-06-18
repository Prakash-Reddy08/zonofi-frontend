import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import {
  AddCustomerScreen,
  AssignCfaScreen,
  AssignDivisionScreen,
  AssignTeamMemberScreen,
  CustomerCFAsPreviewScreen,
  CustomerFirmDetailsScreen,
  SegmentsScreen,
  AddressLocationScreen,
  SellerCustomerDetailScreen,
} from '../screens';
import { CustomerStackParamList } from '@zonofi/zono-app';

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
        name={ZONOAPPROUTES.CUSTOMER_CFA_PREVIEW_SCREEN}
        component={CustomerCFAsPreviewScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ADD_CUSTOMER_SCREEN}
        component={AddCustomerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ASSIGN_CFA_SCREEN}
        component={AssignCfaScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ASSIGN_DIVISION_SCREEN}
        component={AssignDivisionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ASSIGN_TEAM_MEMBER_SCREEN}
        component={AssignTeamMemberScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.SEGMENTS_SCREEN}
        component={SegmentsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ADDRESS_LOCATION_SCREEN}
        component={AddressLocationScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
