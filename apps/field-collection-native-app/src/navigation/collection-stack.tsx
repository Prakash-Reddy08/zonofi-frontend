import React from 'react';
import { InvoiceDetailsScreen, RoutesScreen } from '../screens';
import { CollectionStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/helpers';

const Stack = createNativeStackNavigator<CollectionStackParamList>();
type CollectionStackProps = {};

export const CollectionStack: React.FC<CollectionStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN}
        component={InvoiceDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.ROUTES_SCREEN}
        component={RoutesScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
