import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ErrorBoundary, ZONOAPPROUTES } from '@zonofi/zono-app';
import React from 'react';
import { ThreadsStackParamList } from '@zonofi/zono-app';
import {
  MediaScreen,
  MemberViewInfoScreen,
  ThreadDetails,
  ThreadSearchScreen,
  ConversationScreen as Conversation,
  ClosedThreadScreen,
  MessageInfoScreen,
  RouteCustomersScreen,
} from '../screens';

const Stack = createNativeStackNavigator<ThreadsStackParamList>();
type ThreadsStackProps = {};

const ConversationScreen = (props: any) => {
  return <Conversation key={'conversation'} {...props} />;
};

const IssueThreadScreen = (props: any) => {
  return <Conversation key={'issuethread'} {...props} />;
};

export const ThreadsStack: React.FC<ThreadsStackProps> = () => {
  return (
    <ErrorBoundary>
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
          component={MemberViewInfoScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ISSUE_THREAD_SCREEN}
          component={IssueThreadScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CLOSED_THREAD_SCREEN}
          component={ClosedThreadScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.MESSAGE_INFO_SCREEN}
          component={MessageInfoScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ROUTE_CUSTOMERS_SCREEN}
          component={RouteCustomersScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
