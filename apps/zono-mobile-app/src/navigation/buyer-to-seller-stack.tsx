import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  BuyerToSellerStackNavProps,
  BuyerToSellerStackParamList,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import {
  BeginCampaignScreen,
  CampaignStatusScreen,
  ContactsToCustomerScreen,
  CreateCampaignScreen,
  ReviewProductScreen,
  SelectProductScreen,
  UploadProductScreen,
  ValidateGSTINDetailsScreen,
} from '../screens';

const Stack = createNativeStackNavigator<BuyerToSellerStackParamList>();

export const BuyerToSellerStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={ZONOAPPROUTES.BEGIN_CAMPAIGN__SCREEN}
        component={BeginCampaignScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.VALIDATE_GSTIN_DETAILS_SCREEN}
        component={ValidateGSTINDetailsScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CONTACTS_TO_CUSTOMER_SCREEN}
        component={ContactsToCustomerScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CREATE_CAMPAIGN__SCREEN}
        component={CreateCampaignScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.SELECT_PRODUCT_SCREEN}
        component={SelectProductScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.UPLOAD_PRODUCT_SCREEN}
        component={UploadProductScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.REVIEW_PRODUCT_SCREEN}
        component={ReviewProductScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CAMPAIGN_STATUS_SCREEN}
        component={CampaignStatusScreen}
      />
    </Stack.Navigator>
  );
};
