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
  ConversationDetailsScreen,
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
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name={ZONOAPPROUTES.CONVERSATION_SCREEN}
          component={ConversationScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.THREAD_DETAILS}
          component={ThreadDetails}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.THREAD_SEARCH_SCREEN}
          component={ThreadSearchScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.MEDIA_SCREEN}
          component={MediaScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.MEMBER_INFO_SCREEN}
          component={MemberViewInfoScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ISSUE_THREAD_SCREEN}
          component={IssueThreadScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CLOSED_THREAD_SCREEN}
          component={ClosedThreadScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.MESSAGE_INFO_SCREEN}
          component={MessageInfoScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ROUTE_CUSTOMERS_SCREEN}
          component={RouteCustomersScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CONVERSATION_DETAILS_SCREEN}
          component={ConversationDetailsScreen}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
