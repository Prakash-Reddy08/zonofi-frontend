import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CampaignStackParamList, ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<CampaignStackParamList>();

export const CampaignStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={''}
        component={<></>}
      />
    </Stack.Navigator>
  );
};
