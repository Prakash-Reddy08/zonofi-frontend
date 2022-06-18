import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Header } from '@zonofi/field-collection-home-stack';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/helpers';
import React from 'react';
import { HomeScreen, LoginScreen, OtpScreen, RoutesScreen } from '../screens';
import { HomeStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
          header: ({ navigation }) => (
            <Header user="Mahesh" navigation={navigation} />
          ),
        }}
      />

      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.ROUTES_SCREEN}
        component={RoutesScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
