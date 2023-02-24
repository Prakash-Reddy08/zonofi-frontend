import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChannelsStackParamList } from './stack-param-list';
import React from 'react';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import {
  AddChannelScreen,
  AddMemberScreen,
  ClaimsScreen,
  CreateChannelScreen,
  CustomerScreen,
  EditChannelScreen,
  MyChannelScreen,
  OrdersScreen,
  PrincipalChannelScreen,
  ThreadsDetailsScreen,
  ThreadsScreen,
} from '../screens';
import { ChannelDetailsScreen } from '../screens/channels-stack/channelDetails-screen/ChannelDeatilsScreen';

const Stack = createNativeStackNavigator<ChannelsStackParamList>();
type ChannelsStackProps = {};

export const ChannelsStack: React.FC<ChannelsStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN}
        component={MyChannelScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_CHANNEL_SCREEN}
        component={PrincipalChannelScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CUSTOMER_SCREEN}
        component={CustomerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.THREAD_SCREEN}
        component={ThreadsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CREATE_CHANNEL_SCREEN}
        component={CreateChannelScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ADD_CHANNEL_SCREEN}
        component={AddChannelScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHANNEL_DETAILS_SCREEN}
        component={ChannelDetailsScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.EDIT_CHANNEL_SCREEN}
        component={EditChannelScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ADD_MEMBER_SCREEN}
        component={AddMemberScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.THREAD_DETAILS_SCREEN}
        component={ThreadsDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
