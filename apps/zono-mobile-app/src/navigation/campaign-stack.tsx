import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CampaignStackParamList, ZONOAPPROUTES } from '@zonofi/zono-app';
import {
  CampaignDetailsScreen,
  PromotionsSearchScreen,
} from '../screens/campaign-stack';

const Stack = createNativeStackNavigator<CampaignStackParamList>();

export const CampaignStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN}
        component={CampaignDetailsScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PROMOTION_SEARCH_SCREEN}
        component={PromotionsSearchScreen}
      />
      {/* PromotionsSearchScreen */}
    </Stack.Navigator>
  );
};
