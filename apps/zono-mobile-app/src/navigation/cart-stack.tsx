import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartStackParamList } from '@zonofi/zono-app';
import React from 'react';
import { Header, Strings, ZONOAPPROUTES } from '@zonofi/zono-app';
import {
  CampaignCartScreen,
  CartScreen,
  CartSuccessScreen,
  PoDetailsScreen,
} from '../screens';
import {
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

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
      <Stack.Screen
        name={ZONOAPPROUTES.PO_DETAILS_SCREEN}
        component={PoDetailsScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{
          header: (props) => (
            <Header
              title={Strings.CART_PO_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.navigate(ZONOAPPROUTES.CART_SCREEN);
              }}
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
