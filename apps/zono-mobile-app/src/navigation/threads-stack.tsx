import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import React from 'react';
import { ThreadsStackParamList } from './stack-param-list';
import { ConversationScreen } from '../screens/threads-stack';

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
    </Stack.Navigator>
  );
};
