import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import React, { lazy, Suspense } from 'react';
import { ThreadsStackParamList } from './stack-param-list';
import {
  MediaScreen,
  OrderDetailsEditScreen,
  MmemberViewInfoScreen,
  ThreadDetails,
  ThreadSearchScreen,
} from '../screens/threads-stack';
import { ActivityIndicator } from 'react-native';

const ConversationScreenComponent = lazy(() =>
  import('../screens/threads-stack/conversation-screen').then((module) => ({
    default: module.ConversationScreen,
  }))
);

const ConversationScreen: React.FC = () => (
  <Suspense fallback={<ActivityIndicator />}>
    <ConversationScreenComponent />
  </Suspense>
);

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
      <Stack.Screen
        name={ZONOAPPROUTES.MEDIA_SCREEN}
        component={MediaScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ORDER_DETAILS_EDIT_SCREEN}
        component={OrderDetailsEditScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.MEMBER_INFO_SCREEN}
        component={MmemberViewInfoScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
