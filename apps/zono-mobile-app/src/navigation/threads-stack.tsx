import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import React from 'react';
import { ThreadsStackParamList } from './stack-param-list';
import {
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ConversationScreen,
  ThreadsScreen,
} from '../screens/threads-stack.tsx';

const Stack = createNativeStackNavigator<ThreadsStackParamList>();
type ThreadsStackProps = {};

export const ThreadsStack: React.FC<ThreadsStackProps> = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );

  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.THREAD_SCREEN}
        component={ThreadsScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CONVERSATION_SCREEN}
        component={ConversationScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
