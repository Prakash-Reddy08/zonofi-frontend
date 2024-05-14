import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartStackParamList } from './stack-param-list';
import React from 'react';
import { AppName, Header, Strings, ZONOAPPROUTES } from '@zonofi/zono-app';
import { CartScreen, PoDetailsScreen } from '../screens';
import {
  getBottomTabBarHeight,
  getWorkspace,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import UltimateConfig from 'react-native-ultimate-config';

const Stack = createNativeStackNavigator<CartStackParamList>();
type CartStackProps = {};

export const CartStack: React.FC<CartStackProps> = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );

  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;

  const workspace = getWorkspace(store.getState());

  return (
    <Stack.Navigator>
      {isZonoDigital && (
        <Stack.Screen
          name={ZONOAPPROUTES.CART_SCREEN}
          component={CartScreen}
          initialParams={{ bottomInsets: bottomInsets }}
          options={{ headerShown: false }}
        />
      )}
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
