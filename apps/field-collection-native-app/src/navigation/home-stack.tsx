import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Header } from '@zonofi/field-collection-home-stack';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { HomeScreen, LoginScreen, OtpScreen, RoutesScreen } from '../screens';
import { HomeStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return <Stack.Navigator></Stack.Navigator>;
};
