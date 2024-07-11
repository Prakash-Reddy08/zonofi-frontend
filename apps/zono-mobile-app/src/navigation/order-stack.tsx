import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrderStackParamList } from './stack-param-list';
import React from 'react';
import { OrderDetailsEditScreen, OrderDetailsScreen, TrackPODetailsScreen } from '../screens';
import {
  Header,
  ReorderSuccessView,
  Strings,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';

const Stack = createNativeStackNavigator<OrderStackParamList>();
type OrderStackProps = {};

export const OrderStack: React.FC<OrderStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.ORDER_DETAILS_SCREEN}
        component={OrderDetailsEditScreen}
        options={{
          headerShown: false,
        }}
        // options={{
        //   header: (props) => (
        //     <Header
        //       title={Strings.ORDER_DETAILS}
        //       onPress={() => {
        //         const nav = props.navigation;
        //         nav.canGoBack() && nav.goBack();
        //         dispatch(clearAppliedFilter());
        //       }}
        //     />
        //   ),
        // }}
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
                dispatch(clearAppliedFilter());
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.REORDER_SUCCESS_SCREEN}
        component={ReorderSuccessView}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};
