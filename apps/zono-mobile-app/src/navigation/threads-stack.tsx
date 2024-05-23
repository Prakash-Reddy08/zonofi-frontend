import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import React from 'react';
import { ThreadsStackParamList } from './stack-param-list';
import {
  ConversationScreen,
  ThreadDetails,
  ThreadSearchScreen,
} from '../screens/threads-stack';

const Stack = createNativeStackNavigator<ThreadsStackParamList>();
type ThreadsStackProps = {};

export const ThreadsStack: React.FC<ThreadsStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.CONVERSATION_SCREEN}
        component={ConversationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.THREAD_DETAILS}
        component={ThreadDetails}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.THREAD_SEARCH_SCREEN}
        component={ThreadSearchScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
