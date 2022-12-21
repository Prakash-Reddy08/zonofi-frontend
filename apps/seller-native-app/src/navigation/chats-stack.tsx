import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChatsStackParamList } from './stack-param-list';
import React from 'react';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { ChatBoxScreen } from '../screens';

const Stack = createNativeStackNavigator<ChatsStackParamList>();
type ChatsStackProps = {};

export const ChatsStack: React.FC<ChatsStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN}
        component={ChatBoxScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
