import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  CampaignStackParamList,
  ErrorBoundary,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import {
  CampaignOrderScreen,
  CampaignProductScreen,
  CampaignDetailsScreen,
  PromotionsSearchScreen,
  CreateCampaignViaTemplate,
  SelectCampaignTemplateScreen,
  CampaignCustomerScreen,
  CampaignReviewScreenViaTemplate,
  CampaignEditScreen,
} from '../screens/campaign-stack';

const Stack = createNativeStackNavigator<CampaignStackParamList>();

export const CampaignStack: React.FC = () => {
  return (
    <ErrorBoundary>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name={ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN}
          component={CampaignDetailsScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PROMOTION_SEARCH_SCREEN}
          component={PromotionsSearchScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CAMPAIGN_ORDER_SCREEN}
          component={CampaignOrderScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.SELECT_CAMPAIGN_TEMPLATE_SCREEN}
          component={SelectCampaignTemplateScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CREATE_CAMPAIGN_VIA_TEMPLATE}
          component={CreateCampaignViaTemplate}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CAMPAIGN_PRODUCT_SCREEN}
          component={CampaignProductScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CAMPAIGN_CUSTOMER_SCREEN}
          component={CampaignCustomerScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE}
          component={CampaignReviewScreenViaTemplate}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CAMPAIGN_EDIT_SCREEN}
          component={CampaignEditScreen}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
