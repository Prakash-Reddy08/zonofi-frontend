import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { OnboardingSwiperScreen } from '../screens';
import { OnboardingStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();
type OnboardingStackProps = {};

export const OnboardingStack: React.FC<OnboardingStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ROUTES.ONBOARDING_SWIPER_SCREEN}
        component={OnboardingSwiperScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
