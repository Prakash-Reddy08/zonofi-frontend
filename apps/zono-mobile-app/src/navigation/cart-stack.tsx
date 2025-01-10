import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CartStackParamList, ZONOAPPROUTES } from '@zonofi/zono-app';
import React from 'react';
import { CampaignCartScreen, CartSuccessScreen } from '../screens';

const Stack = createNativeStackNavigator<CartStackParamList>();
type CartStackProps = {};

export const CartStack: React.FC<CartStackProps> = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );

  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.CART_SCREEN}
        component={CampaignCartScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CAMPAIGN_CART_SCREEN}
        component={CampaignCartScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CART_SUCCESS_SCREEN}
        component={CartSuccessScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
