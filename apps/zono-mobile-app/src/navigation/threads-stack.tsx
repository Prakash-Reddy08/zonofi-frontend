import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import React, { lazy, Suspense } from 'react';
import { ThreadsStackParamList } from './stack-param-list';
import {
  MediaScreen,
  MmemberViewInfoScreen,
  ThreadDetails,
  ThreadSearchScreen,
  ConversationScreen,
  IssueThreadScreen,
  CustomerDetailsScreen,
} from '../screens';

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
        name={ZONOAPPROUTES.MEMBER_INFO_SCREEN}
        component={MmemberViewInfoScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ISSUE_THREAD_SCREEN}
        component={IssueThreadScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMER_DETAILS_SCREEN}
        component={CustomerDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
