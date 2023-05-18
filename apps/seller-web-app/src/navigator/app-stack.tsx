import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from './stack-param-list';
import React from 'react';
import { HomeLayout } from '../screens';

const Stack = createNativeStackNavigator<AppStackParamList>();
type AppStackProps = {};

export const AppStack: React.FC<AppStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="home"
        component={HomeLayout}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
