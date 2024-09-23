import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import React from 'react';
import { ThreadsStackParamList } from './stack-param-list';
import {
  MediaScreen,
  MmemberViewInfoScreen,
  ThreadDetails,
  ThreadSearchScreen,
  CustomerDetailsScreen,
  ConversationScreen as Conversation,
  ClosedThreadScreen,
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
        name={ZONOAPPROUTES.CLOSED_THREAD_SCREEN}
        component={ClosedThreadScreen}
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
