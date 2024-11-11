import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BuyerToSellerStackParamList } from './stack-param-list';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import { CreateCampaignScreen } from '../screens';

const Stack = createNativeStackNavigator();

export const BuyerToSellerStack: React.FC<BuyerToSellerStackParamList> = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={ZONOAPPROUTES.CREATE_CAMPAIGN__SCREEN}
        component={CreateCampaignScreen}
      />
    </Stack.Navigator>
  );
};
