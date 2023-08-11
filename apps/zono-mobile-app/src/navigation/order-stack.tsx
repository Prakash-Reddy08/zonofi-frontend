import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrderStackParamList } from './stack-param-list';
import React from 'react';
import { OrderDetailsScreen, TrackPODetailsScreen } from '../screens';
import {
  Header,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { Text, View } from 'react-native';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { getDefaultHeaderHeight } from '@react-navigation/elements';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

const Stack = createNativeStackNavigator<OrderStackParamList>();
type OrderStackProps = {};

export const OrderStack: React.FC<OrderStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.ORDER_DETAILS_SCREEN}
        component={OrderDetailsScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.ORDER_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN}
        component={TrackPODetailsScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.TRACK_PO_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
